/** Textos boilerplate que nao devem aparecer na interface. */
const HIDDEN_FRAGMENTS = [
  "modelos iniciais",
  "padronizar o atendimento",
  "nao substitui parecer",
  "roteiro-modelo",
  "devem ser validados",
  "validados pelo profissional",
  "aguarda validacao",
  "nao constitui parecer",
];

function normalizeForMatch(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

export function popRelevantInfoForDisplay(text: string | undefined): string | null {
  if (!text?.trim()) return null;
  const lower = normalizeForMatch(text);
  if (HIDDEN_FRAGMENTS.some((f) => lower.includes(f))) return null;
  return text.trim();
}

const HIDDEN_SUBTITLE_FRAGMENTS = [
  "pontos de atencao registrados no roteiro",
  "conforme respostas anteriores",
];

/** Subtitulo da etapa: sem repetir o titulo do procedimento nem copy generica. */
export function popStepSubtitleForDisplay(
  subtitle: string | undefined,
  procedureTitle: string
): string | null {
  const text = subtitle?.trim();
  if (!text) return null;
  const norm = normalizeForMatch(text);
  if (normalizeForMatch(procedureTitle) === norm) return null;
  if (HIDDEN_SUBTITLE_FRAGMENTS.some((f) => norm.includes(f))) return null;
  return text;
}