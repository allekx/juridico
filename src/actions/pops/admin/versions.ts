"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import type { PopFieldType, PopStepKind } from "@prisma/client";
import { withPermission } from "@/lib/auth/guards";
import { importFlowToPopVersion } from "@/lib/pops/db/import-flow";
import { auditPopUpdate } from "@/lib/pops/audit";
import { prisma } from "@/lib/prisma/client";

async function requirePopAdmin() {
  return withPermission("pops:edit_content");
}

async function assertVersion(versionId: string, officeId: string) {
  const version = await prisma.popVersion.findFirst({
    where: { id: versionId, pop: { officeId } },
    include: { pop: true },
  });
  if (!version) throw new Error("Versao nao encontrada.");
  return version;
}

function bumpPatch(version: string): string {
  const parts = version.split(".").map((p) => parseInt(p, 10));
  if (parts.length === 3 && parts.every((n) => !Number.isNaN(n))) {
    return `${parts[0]}.${parts[1]}.${parts[2] + 1}`;
  }
  return `${version}-copy`;
}

export async function publishPopVersionAction(versionId: string) {
  const user = await requirePopAdmin();
  const version = await assertVersion(versionId, user.officeId);

  await prisma.popVersion.update({
    where: { id: versionId },
    data: {
      reviewStatus: "PUBLISHED",
      publishedAt: new Date(),
      reviewedById: user.id,
      reviewedAt: new Date(),
    },
  });

  await prisma.popVersion.updateMany({
    where: {
      popId: version.popId,
      id: { not: versionId },
      reviewStatus: "PUBLISHED",
    },
    data: { reviewStatus: "ARCHIVED" },
  });

  void auditPopUpdate(user, "Versao de POP publicada", {
    popId: version.popId,
    popVersionId: versionId,
    version: version.version,
  });

  revalidatePath(`/dashboard/pops/admin/procedures/${version.popId}`);
}

export async function archivePopProcedureAction(popId: string) {
  const user = await requirePopAdmin();
  const pop = await prisma.pop.findFirst({
    where: { id: popId, officeId: user.officeId },
  });
  if (!pop) return;

  await prisma.pop.update({
    where: { id: popId },
    data: { active: false, archivedAt: new Date() },
  });

  void auditPopUpdate(user, "Procedimento POP arquivado", { popId });

  revalidatePath("/dashboard/pops/admin/procedures");
}

export async function duplicatePopVersionAction(versionId: string) {
  const user = await requirePopAdmin();
  const source = await prisma.popVersion.findFirst({
    where: { id: versionId, pop: { officeId: user.officeId } },
    include: {
      pop: true,
      steps: {
        orderBy: { position: "asc" },
        include: {
          questions: { orderBy: { position: "asc" } },
          checklistItems: { orderBy: { position: "asc" } },
        },
      },
    },
  });
  if (!source) return;

  const newVersionLabel = bumpPatch(source.version);

  const created = await prisma.$transaction(async (tx) => {
    const nv = await tx.popVersion.create({
      data: {
        popId: source.popId,
        version: newVersionLabel,
        reviewStatus: "DRAFT",
        relevantInfo: source.relevantInfo,
        attentionPoints: source.attentionPoints ?? undefined,
        legalReferences: source.legalReferences ?? undefined,
        createdById: user.id,
      },
    });

    for (const step of source.steps) {
      const ns = await tx.popStep.create({
        data: {
          popVersionId: nv.id,
          title: step.title,
          description: step.description,
          kind: step.kind,
          stepKey: step.stepKey,
          position: step.position,
        },
      });
      for (const q of step.questions) {
        await tx.popQuestion.create({
          data: {
            stepId: ns.id,
            fieldKey: q.fieldKey,
            question: q.question,
            description: q.description,
            fieldType: q.fieldType,
            required: q.required,
            options: q.options ?? undefined,
            conditionalRule: q.conditionalRule ?? undefined,
            placeholder: q.placeholder,
            hint: q.hint,
            position: q.position,
          },
        });
      }
      for (const c of step.checklistItems) {
        await tx.popChecklistItemTemplate.create({
          data: {
            stepId: ns.id,
            catalogKey: c.catalogKey,
            title: c.title,
            description: c.description,
            required: c.required,
            documentType: c.documentType,
            tier: c.tier,
            position: c.position,
          },
        });
      }
    }
    return nv;
  });

  revalidatePath(`/dashboard/pops/admin/procedures/${source.popId}`);
  redirect(`/dashboard/pops/admin/versions/${created.id}`);
}

export async function reorderPopStepsAction(
  versionId: string,
  orderedStepIds: string[]
) {
  const user = await requirePopAdmin();
  await assertVersion(versionId, user.officeId);

  await prisma.$transaction(
    orderedStepIds.map((id, position) =>
      prisma.popStep.update({
        where: { id, popVersionId: versionId },
        data: { position },
      })
    )
  );

  revalidatePath(`/dashboard/pops/admin/versions/${versionId}`);
}

export async function updatePopVersionMetaAction(
  versionId: string,
  formData: FormData
) {
  const user = await requirePopAdmin();
  const version = await assertVersion(versionId, user.officeId);
  const relevantInfo = String(formData.get("relevantInfo") ?? "").trim();
  const instructions = String(formData.get("instructions") ?? "").trim();

  await prisma.$transaction([
    prisma.popVersion.update({
      where: { id: versionId },
      data: {
        relevantInfo: relevantInfo || version.relevantInfo,
      },
    }),
    prisma.pop.update({
      where: { id: version.popId },
      data: { instructions: instructions || null },
    }),
  ]);

  revalidatePath(`/dashboard/pops/admin/versions/${versionId}`);
}

export async function createPopStepAction(
  versionId: string,
  formData: FormData
) {
  const user = await requirePopAdmin();
  await assertVersion(versionId, user.officeId);

  const title = String(formData.get("title") ?? "").trim();
  const stepKey = String(formData.get("stepKey") ?? "").trim();
  const kind = String(formData.get("kind") ?? "FIELDS") as PopStepKind;

  const max = await prisma.popStep.aggregate({
    where: { popVersionId: versionId },
    _max: { position: true },
  });

  await prisma.popStep.create({
    data: {
      popVersionId: versionId,
      title,
      stepKey,
      kind,
      position: (max._max.position ?? 0) + 1,
    },
  });

  revalidatePath(`/dashboard/pops/admin/versions/${versionId}`);
}

export async function createPopQuestionAction(
  stepId: string,
  formData: FormData
) {
  const user = await requirePopAdmin();
  const step = await prisma.popStep.findFirst({
    where: { id: stepId, popVersion: { pop: { officeId: user.officeId } } },
    select: { id: true, popVersionId: true },
  });
  if (!step) return;

  const fieldKey = String(formData.get("fieldKey") ?? "").trim();
  const question = String(formData.get("question") ?? "").trim();
  const fieldType = String(formData.get("fieldType") ?? "TEXT") as PopFieldType;
  const required = formData.get("required") === "1";

  const max = await prisma.popQuestion.aggregate({
    where: { stepId },
    _max: { position: true },
  });

  await prisma.popQuestion.create({
    data: {
      stepId,
      fieldKey,
      question,
      fieldType,
      required,
      position: (max._max.position ?? 0) + 1,
    },
  });

  revalidatePath(`/dashboard/pops/admin/versions/${step.popVersionId}`);
}

export async function updatePopQuestionAction(
  questionId: string,
  data: {
    question?: string;
    required?: boolean;
    conditionalRuleJson?: string;
    optionsJson?: string;
  }
) {
  const user = await requirePopAdmin();
  const q = await prisma.popQuestion.findFirst({
    where: { id: questionId, step: { popVersion: { pop: { officeId: user.officeId } } } },
    include: { step: true },
  });
  if (!q) return { error: "Pergunta nao encontrada." };

  let conditionalRule: unknown;
  let options: unknown;
  if (data.conditionalRuleJson?.trim()) {
    try {
      conditionalRule = JSON.parse(data.conditionalRuleJson);
    } catch {
      return { error: "JSON de condicional invalido." };
    }
  } else if (data.conditionalRuleJson === "") {
    conditionalRule = null;
  }
  if (data.optionsJson?.trim()) {
    try {
      options = JSON.parse(data.optionsJson);
    } catch {
      return { error: "JSON de opcoes invalido." };
    }
  }

  await prisma.popQuestion.update({
    where: { id: questionId },
    data: {
      ...(data.question !== undefined && { question: data.question.trim() }),
      ...(data.required !== undefined && { required: data.required }),
      ...(conditionalRule !== undefined && { conditionalRule: conditionalRule ?? undefined }),
      ...(options !== undefined && { options: options as object }),
    },
  });

  revalidatePath(`/dashboard/pops/admin/versions/${q.step.popVersionId}`);
  return { ok: true };
}

export async function createChecklistTemplateAction(
  stepId: string,
  formData: FormData
) {
  const user = await requirePopAdmin();
  const step = await prisma.popStep.findFirst({
    where: { id: stepId, popVersion: { pop: { officeId: user.officeId } } },
  });
  if (!step) return;

  const title = String(formData.get("title") ?? "").trim();
  const catalogKey = String(formData.get("catalogKey") ?? "").trim();
  const required = formData.get("required") === "1";

  const max = await prisma.popChecklistItemTemplate.aggregate({
    where: { stepId },
    _max: { position: true },
  });

  await prisma.popChecklistItemTemplate.create({
    data: {
      stepId,
      title,
      catalogKey: catalogKey || null,
      required,
      position: (max._max.position ?? 0) + 1,
    },
  });

  revalidatePath(`/dashboard/pops/admin/versions/${step.popVersionId}`);
}

export async function reimportBuiltinToDraftVersionAction(
  versionId: string
) {
  const user = await requirePopAdmin();
  const version = await prisma.popVersion.findFirst({
    where: { id: versionId, pop: { officeId: user.officeId } },
    include: {
      pop: { include: { category: { include: { area: true } } } },
    },
  });
  if (!version) return;
  if (version.reviewStatus === "PUBLISHED") return;

  const areaSlug = version.pop.category.area.slug;

  const { buildBuiltinPopFlow } = await import(
    "@/constants/pops/content/registry"
  );
  const builtin = buildBuiltinPopFlow(
    areaSlug as "previdenciario",
    version.pop.slug
  );

  await prisma.$transaction(async (tx) => {
    await tx.popStep.deleteMany({ where: { popVersionId: versionId } });
    await importFlowToPopVersion(tx, versionId, builtin);
  });

  revalidatePath(`/dashboard/pops/admin/versions/${versionId}`);
}