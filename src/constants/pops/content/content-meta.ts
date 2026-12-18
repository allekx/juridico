import type { PopContentReviewStatus, PopProcedureSeed } from "@/types/pop-content";

const CONTENT_VERSION = "1.0.0";
const CONTENT_UPDATED = "2026-03-18";

export function baseMeta(
  reviewStatus: PopContentReviewStatus = "NEEDS_VALIDATION",
  legalReferences?: PopProcedureSeed["meta"]["legalReferences"]
): PopProcedureSeed["meta"] {
  return {
    version: CONTENT_VERSION,
    updatedAt: CONTENT_UPDATED,
    reviewStatus,
    reviewedBy: null,
    ...(legalReferences?.length ? { legalReferences } : {}),
  };
}

export const VALIDATION_DISCLAIMER =
  "Roteiro-modelo para organizacao do atendimento. Nao substitui parecer juridico. " +
  "Requisitos, prazos e documentos variam conforme o caso e devem ser validados pelo profissional responsavel.";

export const CRIMINAL_CONDUCT_NOTE =
  "Orientar o cliente a relatar fatos de forma leal. Nao solicitar versao falsa, alteracao de provas ou combinacao de depoimentos.";