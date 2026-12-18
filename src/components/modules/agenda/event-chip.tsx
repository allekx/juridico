import type { KeyboardEvent, MouseEvent } from "react";
import { cn } from "@/lib/utils";
import { agendaEventColorStyle } from "@/constants/agenda";
import { formatOfficeTime } from "@/lib/agenda/office-timezone";
import type { AgendaEventItem } from "@/lib/agenda/queries";

interface EventChipProps {
  event: AgendaEventItem;
  compact?: boolean;
  onClick?: (e: MouseEvent) => void;
  /** Evita <button> dentro de <button> na grade do mes */
  asDiv?: boolean;
}

export function EventChip({
  event,
  compact,
  onClick,
  asDiv,
}: EventChipProps) {
  const colorStyle = agendaEventColorStyle(event.color);
  const className = cn(
    "w-full rounded-md border-2 px-2 text-left shadow-sm transition-[transform,opacity] hover:opacity-95 active:scale-[0.99]",
    compact ? "py-1" : "py-1.5",
    onClick && "cursor-pointer"
  );

  const inner = (
    <>
      <p
        className={cn(
          "truncate font-semibold leading-tight",
          compact ? "text-2xs" : "text-xs"
        )}
      >
        {event.title}
      </p>
      {!compact && (
        <p className="text-2xs opacity-90">
          {formatOfficeTime(event.startAt)}
          {event.location ? ` · ${event.location}` : ""}
        </p>
      )}
    </>
  );

  if (asDiv) {
    return (
      <div
        role="button"
        tabIndex={0}
        onClick={onClick}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onClick?.(e as unknown as MouseEvent);
          }
        }}
        className={className}
        style={colorStyle}
      >
        {inner}
      </div>
    );
  }

  return (
    <button type="button" onClick={onClick} className={className} style={colorStyle}>
      {inner}
    </button>
  );
}