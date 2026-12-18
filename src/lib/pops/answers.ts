import type { PopAnswersMap } from "@/types/pop-flow";

export function answersArrayToMap(
  rows: { fieldKey: string; value: string }[]
): PopAnswersMap {
  const map: PopAnswersMap = {};
  for (const row of rows) {
    map[row.fieldKey] = row.value;
  }
  return map;
}

export function parseMultiSelectValue(value: string | undefined): string[] {
  if (!value?.trim()) return [];
  try {
    const parsed = JSON.parse(value) as unknown;
    if (Array.isArray(parsed)) {
      return parsed.map(String);
    }
  } catch {
  }
  return value.split(",").map((s) => s.trim()).filter(Boolean);
}

export function serializeMultiSelectValue(values: string[]): string {
  return JSON.stringify(values);
}