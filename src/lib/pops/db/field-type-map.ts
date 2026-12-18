import type { PopFieldType as DbPopFieldType, PopStepKind as DbPopStepKind } from "@prisma/client";
import type { PopFieldType, PopStepKind } from "@/types/pop-flow";

const FLOW_TO_DB: Record<PopFieldType, DbPopFieldType> = {
  text: "TEXT",
  textarea: "TEXTAREA",
  date: "DATE",
  number: "NUMBER",
  money: "MONEY",
  yes_no: "YES_NO",
  select: "SELECT",
  multi_select: "MULTI_SELECT",
  checkbox: "CHECKBOX",
  note: "NOTE",
  file: "FILE",
};

const DB_TO_FLOW: Record<DbPopFieldType, PopFieldType> = {
  TEXT: "text",
  TEXTAREA: "textarea",
  DATE: "date",
  NUMBER: "number",
  MONEY: "money",
  YES_NO: "yes_no",
  SELECT: "select",
  MULTI_SELECT: "multi_select",
  CHECKBOX: "checkbox",
  NOTE: "note",
  FILE: "file",
};

export function flowFieldTypeToDb(type: PopFieldType): DbPopFieldType {
  return FLOW_TO_DB[type];
}

export function dbFieldTypeToFlow(type: DbPopFieldType): PopFieldType {
  return DB_TO_FLOW[type];
}

export function flowStepKindToDb(kind: PopStepKind): DbPopStepKind {
  const map: Record<PopStepKind, DbPopStepKind> = {
    client: "CLIENT",
    fields: "FIELDS",
    checklist: "CHECKLIST",
    review: "REVIEW",
  };
  return map[kind];
}

export function dbStepKindToFlow(kind: DbPopStepKind): PopStepKind {
  const map: Record<DbPopStepKind, PopStepKind> = {
    CLIENT: "client",
    FIELDS: "fields",
    CHECKLIST: "checklist",
    REVIEW: "review",
  };
  return map[kind];
}