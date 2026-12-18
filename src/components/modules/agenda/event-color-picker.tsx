"use client";

import type { AppointmentColor } from "@prisma/client";
import {
  AGENDA_EVENT_COLORS,
  DEFAULT_AGENDA_COLOR,
} from "@/constants/agenda";
import { cn } from "@/lib/utils";

interface EventColorPickerProps {
  name?: string;
  defaultValue?: AppointmentColor;
  disabled?: boolean;
}

export function EventColorPicker({
  name = "color",
  defaultValue = DEFAULT_AGENDA_COLOR,
  disabled,
}: EventColorPickerProps) {
  const selected =
    AGENDA_EVENT_COLORS.find((c) => c.value === defaultValue)?.value ??
    DEFAULT_AGENDA_COLOR;

  return (
    <fieldset className="ds-input-group" disabled={disabled}>
      <legend className="text-sm font-medium leading-none text-foreground">
        Cor no calendario
      </legend>
      <div className="flex flex-wrap gap-3 pt-2">
        {AGENDA_EVENT_COLORS.map((option) => (
          <label
            key={option.value}
            className={cn(
              "cursor-pointer",
              disabled && "cursor-not-allowed opacity-60"
            )}
            title={option.label}
          >
            <input
              type="radio"
              name={name}
              value={option.value}
              defaultChecked={option.value === selected}
              disabled={disabled}
              className="peer sr-only"
            />
            <span
              className={cn(
                "block h-9 w-9 rounded-full border-[3px] shadow-sm transition-transform peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-2 peer-checked:scale-110 peer-checked:ring-2 peer-checked:ring-offset-2 peer-checked:ring-foreground/50"
              )}
              style={{
                backgroundColor: option.fill,
                borderColor: option.border,
              }}
              aria-hidden
            />
            <span className="sr-only">{option.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}