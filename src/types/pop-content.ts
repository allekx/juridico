import type { PopFieldDefinition } from "@/types/pop-flow";

export type PopContentReviewStatus =
  | "NEEDS_VALIDATION"
  | "IN_REVIEW"
  | "APPROVED";

export type PopChecklistTier = "essential" | "recommended" | "contextual";

export interface PopLegalReference {
  label: string;
  citation?: string;
}

export interface PopChecklistTemplateTiered {
  catalogKey: string;
  label: string;
  description?: string;
  tier: PopChecklistTier;
}

export interface PopProcedureSeed {
  meta: {
    version: string;
    updatedAt: string;
    reviewStatus: PopContentReviewStatus;
    reviewedBy?: string | null;
    legalReferences?: PopLegalReference[];
  };
  objective: string;
  relevantInfo: string;
  attentionPoints: string[];
  mainQuestions: PopFieldDefinition[];
  complementQuestions: PopFieldDefinition[];
  conditionalQuestions: PopFieldDefinition[];
  checklist: PopChecklistTemplateTiered[];
  observationLabel?: string;
}

export const POP_CHECKLIST_TIER_LABELS: Record<PopChecklistTier, string> = {
  essential: "Essencial (quando aplicavel ao caso)",
  recommended: "Recomendado",
  contextual: "Depende das circunstancias",
};

export const POP_REVIEW_STATUS_LABELS: Record<PopContentReviewStatus, string> = {
  NEEDS_VALIDATION: "Aguarda validacao profissional",
  IN_REVIEW: "Em revisao",
  APPROVED: "Aprovado para uso",
};