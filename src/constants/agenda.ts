import type { AppointmentColor, AppointmentType } from "@prisma/client";

export type CalendarView = "day" | "week" | "month";

export const CALENDAR_VIEWS: { id: CalendarView; label: string }[] = [
  { id: "day", label: "Dia" },
  { id: "week", label: "Semana" },
  { id: "month", label: "Mês" },
];

/** Tipos exibidos na agenda jurídica */
export const AGENDA_EVENT_TYPES: {
  value: AppointmentType;
  label: string;
  color: string;
  bgClass: string;
}[] = [
  {
    value: "HEARING",
    label: "Audiência",
    color: "#6366F1",
    bgClass: "bg-indigo-500/15 text-indigo-700 border-indigo-500/30",
  },
  {
    value: "MEETING",
    label: "Reunião",
    color: "#10B981",
    bgClass: "bg-emerald-500/15 text-emerald-700 border-emerald-500/30",
  },
  {
    value: "DEADLINE",
    label: "Prazo",
    color: "#F59E0B",
    bgClass: "bg-amber-500/15 text-amber-800 border-amber-500/30",
  },
  {
    value: "RETURN",
    label: "Retorno",
    color: "#8B5CF6",
    bgClass: "bg-violet-500/15 text-violet-700 border-violet-500/30",
  },
];

export const AGENDA_TYPE_MAP = Object.fromEntries(
  AGENDA_EVENT_TYPES.map((t) => [t.value, t])
) as Record<string, (typeof AGENDA_EVENT_TYPES)[number]>;

/** Cores do cartao no calendario (hex para nao depender de classes Tailwind dinamicas) */
export const AGENDA_EVENT_COLORS: {
  value: AppointmentColor;
  label: string;
  fill: string;
  border: string;
  text: string;
}[] = [
  {
    value: "YELLOW",
    label: "Amarelo",
    fill: "#FACC15",
    border: "#CA8A04",
    text: "#422006",
  },
  {
    value: "RED",
    label: "Vermelho",
    fill: "#F87171",
    border: "#DC2626",
    text: "#450A0A",
  },
  {
    value: "BLUE",
    label: "Azul",
    fill: "#60A5FA",
    border: "#2563EB",
    text: "#1E3A8A",
  },
  {
    value: "GREEN",
    label: "Verde",
    fill: "#4ADE80",
    border: "#16A34A",
    text: "#14532D",
  },
  {
    value: "PINK",
    label: "Rosa",
    fill: "#F472B6",
    border: "#DB2777",
    text: "#500724",
  },
];

export const DEFAULT_AGENDA_COLOR: AppointmentColor = "BLUE";

export const AGENDA_COLOR_MAP = Object.fromEntries(
  AGENDA_EVENT_COLORS.map((c) => [c.value, c])
) as Record<AppointmentColor, (typeof AGENDA_EVENT_COLORS)[number]>;

export function agendaEventColorStyle(
  color: AppointmentColor | null | undefined
): { backgroundColor: string; borderColor: string; color: string } {
  const key = color ?? DEFAULT_AGENDA_COLOR;
  const palette =
    AGENDA_COLOR_MAP[key] ?? AGENDA_COLOR_MAP[DEFAULT_AGENDA_COLOR];
  return {
    backgroundColor: palette.fill,
    borderColor: palette.border,
    color: palette.text,
  };
}

export const NOTIFY_OPTIONS = [
  { value: 15, label: "15 minutos antes" },
  { value: 30, label: "30 minutos antes" },
  { value: 60, label: "1 hora antes" },
  { value: 1440, label: "1 dia antes" },
  { value: 2880, label: "2 dias antes" },
];

export const HOUR_START = 7;
export const HOUR_END = 21;
