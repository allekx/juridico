/** Horario de parede do escritorio (compromissos sempre neste fuso). */
export const OFFICE_TIMEZONE = "America/Manaus";

const officePartsFormatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: OFFICE_TIMEZONE,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
});

function readParts(instant: Date) {
  const parts = officePartsFormatter.formatToParts(instant);
  const get = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((p) => p.type === type)?.value ?? "";

  return {
    year: Number(get("year")),
    month: Number(get("month")),
    day: Number(get("day")),
    hour: Number(get("hour")),
    minute: Number(get("minute")),
  };
}

/** Data/hora do formulario (Manaus) -> instante salvo no banco (timestamptz). */
export function parseOfficeLocalDateTime(date: string, time: string): Date {
  const [y, mo, d] = date.split("-").map(Number);
  const [h, mi] = time.split(":").map(Number);

  let utc = Date.UTC(y, mo - 1, d, h, mi, 0, 0);

  for (let i = 0; i < 4; i++) {
    const got = readParts(new Date(utc));
    if (
      got.year === y &&
      got.month === mo &&
      got.day === d &&
      got.hour === h &&
      got.minute === mi
    ) {
      return new Date(utc);
    }

    const gotMinutes = got.hour * 60 + got.minute;
    const wantMinutes = h * 60 + mi;
    const dayShift =
      (got.year - y) * 525600 +
      (got.month - mo) * 43200 +
      (got.day - d) * 1440 +
      (gotMinutes - wantMinutes);
    utc -= dayShift * 60 * 1000;
  }

  return new Date(utc);
}

export function toOfficeDateParam(instant: Date | string): string {
  const d = typeof instant === "string" ? new Date(instant) : instant;
  const p = readParts(d);
  const m = String(p.month).padStart(2, "0");
  const day = String(p.day).padStart(2, "0");
  return `${p.year}-${m}-${day}`;
}

export function toOfficeTimeInputValue(instant: Date | string): string {
  const d = typeof instant === "string" ? new Date(instant) : instant;
  const p = readParts(d);
  return `${String(p.hour).padStart(2, "0")}:${String(p.minute).padStart(2, "0")}`;
}

export function formatOfficeTime(instant: Date | string): string {
  const d = typeof instant === "string" ? new Date(instant) : instant;
  return new Intl.DateTimeFormat("pt-BR", {
    timeZone: OFFICE_TIMEZONE,
    hour: "2-digit",
    minute: "2-digit",
  }).format(d);
}

export function getOfficeHour(instant: Date | string): number {
  const d = typeof instant === "string" ? new Date(instant) : instant;
  return readParts(d).hour;
}