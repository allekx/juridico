import { revalidateTag } from "next/cache";

export function crmStatsTag(officeId: string) {
  return `crm-stats-${officeId}`;
}

export function crmKanbanLeadsTag(officeId: string) {
  return `crm-kanban-leads-${officeId}`;
}

export function kanbanBoardTag(officeId: string) {
  return `kanban-board-${officeId}`;
}

export function crmHistoryTag(officeId: string) {
  return `crm-history-${officeId}`;
}

export function notificationsTag(userId: string) {
  return `notifications-${userId}`;
}

export function revalidateCrmCaches(
  officeId: string,
  tags: Array<"stats" | "kanban-leads" | "kanban-board" | "history"> = [
    "stats",
    "kanban-leads",
    "kanban-board",
  ]
) {
  if (tags.includes("stats")) revalidateTag(crmStatsTag(officeId));
  if (tags.includes("kanban-leads")) revalidateTag(crmKanbanLeadsTag(officeId));
  if (tags.includes("kanban-board")) revalidateTag(kanbanBoardTag(officeId));
  if (tags.includes("history")) revalidateTag(crmHistoryTag(officeId));
}
