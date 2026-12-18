export type PopFieldType =
  | "text"
  | "textarea"
  | "date"
  | "number"
  | "money"
  | "yes_no"
  | "select"
  | "multi_select"
  | "checkbox"
  | "note"
  | "file";

export type PopStepKind =
  | "client"
  | "fields"
  | "checklist"
  | "review";

export interface PopFieldCondition {
  field: string;
  op?: "eq" | "neq" | "in" | "truthy";
  value?: string | string[] | boolean;
}

export interface PopFieldDefinition {
  key: string;
  label: string;
  type: PopFieldType;
  required?: boolean;
  placeholder?: string;
  hint?: string;
  options?: { value: string; label: string }[];
  showWhen?: PopFieldCondition;
}

export interface PopChecklistTemplate {
  catalogKey: string;
  label: string;
  description?: string;
  tier?: "essential" | "recommended" | "contextual";
}

export interface PopStepDefinition {
  id: string;
  title: string;
  subtitle?: string;
  kind: PopStepKind;
  fields?: PopFieldDefinition[];
}

export interface PopFlowMeta {
  version: string;
  updatedAt: string;
  reviewStatus: "NEEDS_VALIDATION" | "IN_REVIEW" | "APPROVED";
  reviewedByLabel?: string | null;
  legalReferences?: { label: string; citation?: string }[];
  objective: string;
  relevantInfo: string;
  attentionPoints: string[];
}

export interface PopFlowDefinition {
  version: 1;
  procedureSlug: string;
  areaSlug: string;
  meta: PopFlowMeta;
  steps: PopStepDefinition[];
  checklistTemplates?: PopChecklistTemplate[];
}

export type PopAnswersMap = Record<string, string>;