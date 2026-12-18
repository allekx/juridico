import type { PopAttendanceStatus } from "@prisma/client";

export const POP_ATTENDANCE_STATUS_LABELS: Record<PopAttendanceStatus, string> = {
  IN_PROGRESS: "Em andamento",
  COMPLETED: "Concluido",
  ARCHIVED: "Arquivado",
};