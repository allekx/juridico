import type { PopChecklistItemStatus } from "@prisma/client";

export const POP_CHECKLIST_STATUS_LABELS: Record<PopChecklistItemStatus, string> = {
  REQUESTED: "Solicitado",
  PENDING: "Pendente",
  RECEIVED: "Recebido",
  VERIFIED: "Conferido",
  NOT_APPLICABLE: "N\u00e3o aplic\u00e1vel",
};

/** Status in which the item counts as physically/logically received (not only requested). */
export const POP_RECEIVED_STATUSES: PopChecklistItemStatus[] = [
  "RECEIVED",
  "VERIFIED",
];

export function isPopChecklistItemReceived(
  status: PopChecklistItemStatus
): boolean {
  return POP_RECEIVED_STATUSES.includes(status) || status === "NOT_APPLICABLE";
}

export const POP_PENDING_CHECKLIST_STATUSES: PopChecklistItemStatus[] = [
  "PENDING",
  "REQUESTED",
];