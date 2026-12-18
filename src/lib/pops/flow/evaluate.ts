import type { PopAnswersMap, PopFieldCondition, PopFieldDefinition } from "@/types/pop-flow";

export function evaluateCondition(
  condition: PopFieldCondition,
  answers: PopAnswersMap
): boolean {
  const actual = answers[condition.field];
  const op = condition.op ?? "eq";

  if (op === "truthy") {
    return actual === "sim" || actual === "true" || actual === "1";
  }
  if (op === "eq") {
    return actual === String(condition.value ?? "");
  }
  if (op === "neq") {
    return actual !== String(condition.value ?? "");
  }
  if (op === "in") {
    const allowed = condition.value;
    if (!Array.isArray(allowed)) return false;
    return allowed.includes(actual);
  }
  return true;
}

export function isFieldVisible(
  field: PopFieldDefinition,
  answers: PopAnswersMap
): boolean {
  if (!field.showWhen) return true;
  return evaluateCondition(field.showWhen, answers);
}

export function getVisibleFields(
  fields: PopFieldDefinition[] | undefined,
  answers: PopAnswersMap
): PopFieldDefinition[] {
  if (!fields?.length) return [];
  return fields.filter((f) => isFieldVisible(f, answers));
}