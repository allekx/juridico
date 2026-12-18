import type { Prisma } from "@prisma/client";
import type { PopFlowDefinition } from "@/types/pop-flow";
import {
  flowFieldTypeToDb,
  flowStepKindToDb,
} from "@/lib/pops/db/field-type-map";

type Tx = Prisma.TransactionClient;

export async function importFlowToPopVersion(
  tx: Tx,
  versionId: string,
  flow: PopFlowDefinition
) {
  const checklistStepKey = flow.steps.find((s) => s.kind === "checklist")?.id ?? "documentacao";
  const templates = flow.checklistTemplates ?? [];

  let position = 0;
  for (const step of flow.steps) {
    const createdStep = await tx.popStep.create({
      data: {
        popVersionId: versionId,
        title: step.title,
        description: step.subtitle ?? null,
        kind: flowStepKindToDb(step.kind),
        stepKey: step.id,
        position: position++,
      },
    });

    if (step.fields?.length) {
      let fpos = 0;
      for (const field of step.fields) {
        await tx.popQuestion.create({
          data: {
            stepId: createdStep.id,
            fieldKey: field.key,
            question: field.label,
            fieldType: flowFieldTypeToDb(field.type),
            required: field.required ?? false,
            options: field.options?.length ? field.options : undefined,
            conditionalRule: field.showWhen
              ? (field.showWhen as object)
              : undefined,
            placeholder: field.placeholder ?? null,
            hint: field.hint ?? null,
            position: fpos++,
          },
        });
      }
    }

    if (step.kind === "checklist" && templates.length > 0) {
      let cpos = 0;
      for (const t of templates) {
        await tx.popChecklistItemTemplate.create({
          data: {
            stepId: createdStep.id,
            catalogKey: t.catalogKey,
            title: t.label,
            description: t.description ?? null,
            required: t.tier === "essential",
            documentType: null,
            tier: t.tier ?? null,
            position: cpos++,
          },
        });
      }
    }
  }

  await tx.popVersion.update({
    where: { id: versionId },
    data: {
      relevantInfo: flow.meta.relevantInfo,
      attentionPoints: flow.meta.attentionPoints,
      legalReferences: flow.meta.legalReferences ?? undefined,
    },
  });

  void checklistStepKey;
}