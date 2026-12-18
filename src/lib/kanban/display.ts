import type { CasePriority } from "@prisma/client";
import {
  CASE_PRIORITY_LABELS,
  CASE_PRIORITY_VARIANT,
} from "@/constants/crm";

const PRIORITIES: CasePriority[] = ["LOW", "MEDIUM", "HIGH", "URGENT"];

export function kanbanPriorityBadge(priority: CasePriority | string | null | undefined) {
  const key = PRIORITIES.includes(priority as CasePriority)
    ? (priority as CasePriority)
    : "MEDIUM";
  return {
    label: CASE_PRIORITY_LABELS[key],
    variant: CASE_PRIORITY_VARIANT[key],
  };
}