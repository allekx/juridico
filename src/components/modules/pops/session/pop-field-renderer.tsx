"use client";

import Link from "next/link";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { FormField } from "@/components/shared/forms/form-field";
import {
  parseMultiSelectValue,
  serializeMultiSelectValue,
} from "@/lib/pops/answers";
import { cn } from "@/lib/utils";
import type { PopFieldDefinition } from "@/types/pop-flow";

interface PopFieldRendererProps {
  field: PopFieldDefinition;
  value: string;
  onChange: (key: string, value: string) => void;
  clientId?: string | null;
}

export function PopFieldRenderer({
  field,
  value,
  onChange,
  clientId,
}: PopFieldRendererProps) {
  const id = `pop-field-${field.key}`;

  if (field.type === "yes_no") {
    return (
      <FormField label={field.label} htmlFor={id} required={field.required} hint={field.hint}>
        <div className="flex flex-wrap gap-4" id={id}>
          {[
            { v: "sim", l: "Sim" },
            { v: "nao", l: "Nao" },
          ].map((opt) => (
            <label key={opt.v} className="flex cursor-pointer items-center gap-2 text-sm">
              <input
                type="radio"
                name={field.key}
                value={opt.v}
                checked={value === opt.v}
                onChange={() => onChange(field.key, opt.v)}
                className="h-4 w-4"
              />
              {opt.l}
            </label>
          ))}
        </div>
      </FormField>
    );
  }

  if (field.type === "select") {
    return (
      <FormField label={field.label} htmlFor={id} required={field.required} hint={field.hint}>
        <select
          id={id}
          value={value}
          onChange={(e) => onChange(field.key, e.target.value)}
          className="flex h-10 w-full rounded-md border border-input bg-background px-3 text-sm"
        >
          <option value="">Selecione...</option>
          {field.options?.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </FormField>
    );
  }

  if (field.type === "multi_select") {
    const selected = parseMultiSelectValue(value);
    return (
      <FormField label={field.label} htmlFor={id} required={field.required} hint={field.hint}>
        <div id={id} className="space-y-2">
          {field.options?.map((opt) => {
            const checked = selected.includes(opt.value);
            return (
              <label
                key={opt.value}
                className="flex cursor-pointer items-center gap-2 text-sm"
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => {
                    const next = checked
                      ? selected.filter((v) => v !== opt.value)
                      : [...selected, opt.value];
                    onChange(field.key, serializeMultiSelectValue(next));
                  }}
                  className="h-4 w-4 rounded border-input"
                />
                {opt.label}
              </label>
            );
          })}
        </div>
      </FormField>
    );
  }

  if (field.type === "checkbox") {
    return (
      <FormField label={field.label} htmlFor={id} hint={field.hint}>
        <label className="flex cursor-pointer items-center gap-2 text-sm">
          <input
            id={id}
            type="checkbox"
            checked={value === "sim" || value === "true"}
            onChange={(e) => onChange(field.key, e.target.checked ? "sim" : "nao")}
            className="h-4 w-4 rounded border-input"
          />
          {field.placeholder ?? "Confirmar"}
        </label>
      </FormField>
    );
  }

  if (field.type === "textarea" || field.type === "note") {
    return (
      <FormField label={field.label} htmlFor={id} required={field.required} hint={field.hint}>
        <Textarea
          id={id}
          value={value}
          onChange={(e) => onChange(field.key, e.target.value)}
          placeholder={field.placeholder}
          rows={field.type === "note" ? 5 : 4}
        />
      </FormField>
    );
  }

  if (field.type === "file") {
    return (
      <FormField label={field.label} htmlFor={id} hint={field.hint}>
        <div className="rounded-md border border-dashed border-input bg-muted/30 p-4 text-sm text-muted-foreground">
          {clientId ? (
            <p>
              Utilize a pasta digital do cliente para anexar arquivos.{" "}
              <Link
                href={`/dashboard/documentos/${clientId}`}
                className="font-medium text-primary underline-offset-2 hover:underline"
                target="_blank"
              >
                Abrir documentos
              </Link>
            </p>
          ) : (
            <p>
              Vincule um cliente cadastrado para anexar documentos na pasta
              digital. Registre abaixo referencias ou pendencias.
            </p>
          )}
          <Textarea
            id={id}
            className="mt-3"
            value={value}
            onChange={(e) => onChange(field.key, e.target.value)}
            placeholder="Referencias de arquivos, links ou observacoes..."
            rows={2}
          />
        </div>
      </FormField>
    );
  }

  const inputType =
    field.type === "date"
      ? "date"
      : field.type === "number"
        ? "number"
        : field.type === "money"
          ? "text"
          : "text";

  return (
    <FormField label={field.label} htmlFor={id} required={field.required} hint={field.hint}>
      <Input
        id={id}
        type={inputType}
        value={value}
        onChange={(e) => onChange(field.key, e.target.value)}
        placeholder={
          field.type === "money" ? "0,00" : field.placeholder
        }
        inputMode={field.type === "money" ? "decimal" : undefined}
        className={cn(field.type === "money" && "font-mono")}
      />
    </FormField>
  );
}