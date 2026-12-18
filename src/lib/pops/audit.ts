import { logCreate, logUpdate } from "@/lib/audit/service";
import type { AuthUser } from "@/types/auth";

/** Metadados seguros: sem CPF, respostas ou conteudo sensivel. */
export type PopAuditMeta = {
  popId?: string;
  popVersionId?: string;
  attendanceId?: string;
  areaSlug?: string;
  procedureSlug?: string;
  clientId?: string;
  version?: string;
};

export async function auditPopCreate(
  user: Pick<AuthUser, "id" | "officeId">,
  description: string,
  meta?: PopAuditMeta
) {
  await logCreate(
    user,
    "pop_attendance",
    meta?.attendanceId ?? meta?.popId ?? "pop",
    description,
    meta as Record<string, unknown> | undefined
  );
}

export async function auditPopUpdate(
  user: Pick<AuthUser, "id" | "officeId">,
  description: string,
  meta?: PopAuditMeta
) {
  await logUpdate(
    user,
    meta?.popVersionId ? "pop_version" : "pop_attendance",
    meta?.attendanceId ?? meta?.popVersionId ?? meta?.popId ?? "pop",
    description,
    meta as Record<string, unknown> | undefined
  );
}