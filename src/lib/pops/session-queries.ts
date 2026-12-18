import { prisma } from "@/lib/prisma/client";
import { loadPopFlowForAttendance } from "@/lib/pops/flow/load-flow";
import { answersArrayToMap } from "@/lib/pops/answers";
import type { PopAreaSlug } from "@/types/pops";

export async function getPopSessionBundle(sessionId: string, officeId: string) {
  const session = await prisma.popAttendance.findFirst({
    where: { id: sessionId, officeId },
    include: {
      client: {
        select: {
          id: true,
          name: true,
          cpfCnpj: true,
          email: true,
          phone: true,
          city: true,
          state: true,
        },
      },
      answers: { select: { fieldKey: true, answer: true } },
      checklistStatus: {
        orderBy: { updatedAt: "asc" },
        include: {
          checklistItem: true,
        },
      },
      user: { select: { name: true } },
      popVersion: {
        include: {
          pop: {
            include: {
              category: { include: { area: true } },
            },
          },
        },
      },
    },
  });

  if (!session) return null;

  const flow = await loadPopFlowForAttendance(session.popVersionId);
  if (!flow) return null;

  const answers = answersArrayToMap(
    session.answers.map((a) => ({ fieldKey: a.fieldKey, value: a.answer }))
  );

  let currentStep = session.currentStep;
  if (session.currentStepId) {
    const idx = flow.steps.findIndex((s) => s.id === session.currentStepId);
    if (idx >= 0) currentStep = idx;
  }

  const areaSlug = session.popVersion.pop.category.area.slug as PopAreaSlug;
  const procedureSlug = session.popVersion.pop.slug;

  const checklistItems = session.checklistStatus.map((row, index) => ({
    id: row.id,
    catalogKey: row.checklistItem?.catalogKey ?? null,
    label: row.checklistItem?.title ?? row.customLabel ?? "Item",
    description: row.checklistItem?.description ?? null,
    status: row.status,
    notes: row.observation,
    sortOrder: index,
    isCustom: !row.checklistItemId,
  }));

  return {
    session: {
      id: session.id,
      officeId: session.officeId,
      clientId: session.clientId,
      client: session.client,
      status: session.status,
      currentStep,
      currentStepId: session.currentStepId,
      practiceAreaSlug: areaSlug,
      procedureSlug,
      startedAt: session.startedAt,
      completedAt: session.completedAt,
      createdBy: session.user,
    },
    flow,
    answers,
    checklistItems,
    popMeta: {
      popId: session.popVersion.popId,
      popVersionId: session.popVersionId,
      versionLabel: session.popVersion.version,
      procedureTitle: session.popVersion.pop.title,
      areaName: session.popVersion.pop.category.area.name,
    },
  };
}