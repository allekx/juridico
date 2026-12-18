import type { PopFieldDefinition } from "@/types/pop-flow";

export const yesNo: PopFieldDefinition["options"] = [
  { value: "sim", label: "Sim" },
  { value: "nao", label: "Nao" },
];

export function yn(
  key: string,
  label: string,
  opts?: Partial<PopFieldDefinition>
): PopFieldDefinition {
  return { key, label, type: "yes_no", options: yesNo, ...opts };
}

export function txt(
  key: string,
  label: string,
  opts?: Partial<PopFieldDefinition>
): PopFieldDefinition {
  return { key, label, type: "text", ...opts };
}

export function area(
  key: string,
  label: string,
  opts?: Partial<PopFieldDefinition>
): PopFieldDefinition {
  return { key, label, type: "textarea", ...opts };
}