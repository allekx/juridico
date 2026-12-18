import { POP_RECEIVED_STATUSES } from "@/constants/pops/checklist-status";
import { getVisibleFields } from "@/lib/pops/flow/evaluate";
import type { PopAnswersMap, PopFlowDefinition } from "@/types/pop-flow";
import type { PopChecklistItemStatus } from "@prisma/client";

interface ChecklistRow {
  status: PopChecklistItemStatus;
}

export function computePopProgress(
  flow: PopFlowDefinition,
  answers: PopAnswersMap,
  checklist: ChecklistRow[],
  currentStepIndex: number
) {
  let totalFields = 0;
  let answeredFields = 0;

  for (const step of flow.steps) {
    if (step.kind === "review") continue;
    const visible = getVisibleFields(step.fields, answers);
    for (const field of visible) {
      if (field.type === "note" || field.type === "file") continue;
      totalFields += 1;
      const val = answers[field.key]?.trim();
      if (val) answeredFields += 1;
    }
  }

  const applicable = checklist.filter((c) => c.status !== "NOT_APPLICABLE");
  const received = checklist.filter((c) =>
    POP_RECEIVED_STATUSES.includes(c.status)
  );
  const pending = checklist.filter(
    (c) => c.status === "PENDING" || c.status === "REQUESTED"
  );

  const stepTotal = flow.steps.length;
  const stepCurrent = Math.min(currentStepIndex + 1, stepTotal);

  const fieldRatio = totalFields > 0 ? answeredFields / totalFields : 1;
  const docRatio =
    applicable.length > 0 ? received.length / applicable.length : 1;
  const stepRatio = stepTotal > 0 ? stepCurrent / stepTotal : 0;

  const percent = Math.round(
    (fieldRatio * 0.5 + docRatio * 0.25 + stepRatio * 0.25) * 100
  );

  return {
    stepCurrent,
    stepTotal,
    answeredFields,
    totalFields,
    documentsReceived: received.length,
    documentsApplicable: applicable.length,
    pendingCount: pending.length,
    percent: Math.min(100, percent),
  };
}