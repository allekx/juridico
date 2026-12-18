import { prisma } from "@/lib/prisma/client";
import {
  dbFieldTypeToFlow,
  dbStepKindToFlow,
} from "@/lib/pops/db/field-type-map";
import type { PopAreaSlug } from "@/types/pops";
import type {
  PopFlowDefinition,
  PopFieldCondition,
  PopChecklistTemplate,
} from "@/types/pop-flow";

function mapReviewStatus(
  status: string
): PopFlowDefinition["meta"]["reviewStatus"] {
  if (status === "PUBLISHED" || status === "APPROVED") return "APPROVED";
  if (status === "IN_REVIEW") return "IN_REVIEW";
  return "NEEDS_VALIDATION";
}

export async function loadPopFlowFromVersionId(
  versionId: string
): Promise<PopFlowDefinition | null> {
  const version = await prisma.popVersion.findUnique({
    where: { id: versionId },
    include: {
      pop: {
        include: {
          category: { include: { area: true } },
        },
      },
      steps: {
        orderBy: { position: "asc" },
        include: {
          questions: { orderBy: { position: "asc" } },
          checklistItems: { orderBy: { position: "asc" } },
        },
      },
    },
  });

  if (!version) return null;

  const areaSlug = version.pop.category.area.slug as PopAreaSlug;
  const procedureSlug = version.pop.slug;

  let checklistTemplates: PopChecklistTemplate[] = [];
  const steps = version.steps.map((step) => {
    if (step.kind === "CHECKLIST" && step.checklistItems.length > 0) {
      checklistTemplates = step.checklistItems.map((c) => ({
        catalogKey: c.catalogKey ?? c.id,
        label: c.title,
        description: c.description ?? undefined,
        tier: (c.tier as PopChecklistTemplate["tier"]) ?? undefined,
      }));
    }

    return {
      id: step.stepKey,
      title: step.title,
      subtitle: step.description ?? undefined,
      kind: dbStepKindToFlow(step.kind),
      fields:
        step.questions.length > 0
          ? step.questions.map((q) => ({
              key: q.fieldKey,
              label: q.question,
              type: dbFieldTypeToFlow(q.fieldType),
              required: q.required,
              placeholder: q.placeholder ?? undefined,
              hint: q.hint ?? undefined,
              options: q.options as { value: string; label: string }[] | undefined,
              showWhen: q.conditionalRule
                ? (q.conditionalRule as unknown as PopFieldCondition)
                : undefined,
            }))
          : undefined,
    };
  });

  const legalRefs = version.legalReferences as
    | { label: string; citation?: string }[]
    | null;

  const attention = version.attentionPoints as string[] | null;

  return {
    version: 1,
    areaSlug,
    procedureSlug,
    meta: {
      version: version.version,
      updatedAt: version.updatedAt.toISOString().slice(0, 10),
      reviewStatus: mapReviewStatus(version.reviewStatus),
      reviewedByLabel: version.reviewedById ? null : null,
      legalReferences: legalRefs ?? undefined,
      objective: version.pop.title,
      relevantInfo: version.relevantInfo ?? "",
      attentionPoints: attention ?? [],
    },
    steps,
    checklistTemplates:
      checklistTemplates.length > 0 ? checklistTemplates : undefined,
  };
}