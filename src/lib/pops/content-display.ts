/** Textos boilerplate que nao devem aparecer na interface. */
const HIDDEN_FRAGMENTS = [
  "modelos iniciais",
  "padronizar o atendimento",
  "nao substitui parecer",
  "não substitui parecer",
  "roteiro-modelo",
  "devem ser validados",
  "validados pelo profissional",
  "aguarda validacao",
  "aguarda validação",
  "nao constitui parecer",
  "não constitui parecer",
];

export function popRelevantInfoForDisplay(text: string | undefined): string | null {
  if (!text?.trim()) return null;
  const lower = text.toLowerCase();
  if (HIDDEN_FRAGMENTS.some((f) => lower.includes(f))) return null;
  return text.trim();
}