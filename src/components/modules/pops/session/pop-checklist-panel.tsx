"use client";

import { useState, useTransition } from "react";
import { Plus } from "lucide-react";
import type { PopChecklistItemStatus } from "@prisma/client";
import {
  addPopChecklistItemAction,
  updatePopChecklistItemAction,
} from "@/actions/pops/session";
import { POP_CHECKLIST_STATUS_LABELS } from "@/constants/pops/checklist-status";
import { POP_CHECKLIST_TIER_LABELS } from "@/types/pop-content";
import type { PopChecklistTier } from "@/types/pop-content";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";

export interface PopChecklistItemView {
  id: string;
  label: string;
  description: string | null;
  status: PopChecklistItemStatus;
  notes: string | null;
  isCustom: boolean;
  tier?: PopChecklistTier | null;
}

const STATUS_ORDER: PopChecklistItemStatus[] = [
  "PENDING",
  "REQUESTED",
  "RECEIVED",
  "VERIFIED",
  "NOT_APPLICABLE",
];

interface PopChecklistPanelProps {
  sessionId: string;
  items: PopChecklistItemView[];
  readOnly?: boolean;
}

export function PopChecklistPanel({
  sessionId,
  items,
  readOnly = false,
}: PopChecklistPanelProps) {
  const [pending, start] = useTransition();
  const [newLabel, setNewLabel] = useState("");
  const [showAdd, setShowAdd] = useState(false);

  function updateItem(
    itemId: string,
    patch: { status?: PopChecklistItemStatus; notes?: string }
  ) {
    start(async () => {
      await updatePopChecklistItemAction(sessionId, itemId, patch);
    });
  }

  function addItem() {
    if (!newLabel.trim()) return;
    start(async () => {
      await addPopChecklistItemAction(sessionId, newLabel);
      setNewLabel("");
      setShowAdd(false);
    });
  }

  const tiers: PopChecklistTier[] = ["essential", "recommended", "contextual"];
  const custom = items.filter((i) => i.isCustom);
  const catalog = items.filter((i) => !i.isCustom);

  function renderItem(item: PopChecklistItemView) {
    return (
      <li
        key={item.id}
        className="rounded-lg border border-border/80 bg-card p-4 space-y-3"
      >
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <p className="font-medium">{item.label}</p>
                {item.description ? (
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                ) : null}
              </div>
              {item.isCustom ? (
                <Badge variant="outline" className="text-xs">
                  Personalizado
                </Badge>
              ) : null}
            </div>

            {readOnly ? (
              <Badge variant="secondary">
                {POP_CHECKLIST_STATUS_LABELS[item.status]}
              </Badge>
            ) : (
              <select
                className="h-9 w-full max-w-xs rounded-md border border-input bg-background px-3 text-sm sm:w-auto"
                value={item.status}
                disabled={pending}
                onChange={(e) =>
                  updateItem(item.id, {
                    status: e.target.value as PopChecklistItemStatus,
                  })
                }
                aria-label={`Status: ${item.label}`}
              >
                {STATUS_ORDER.map((s) => (
                  <option key={s} value={s}>
                    {POP_CHECKLIST_STATUS_LABELS[s]}
                  </option>
                ))}
              </select>
            )}

            {!readOnly ? (
              <Textarea
                placeholder="Observacoes sobre este documento..."
                defaultValue={item.notes ?? ""}
                rows={2}
                className="text-sm"
                onBlur={(e) => {
                  const v = e.target.value;
                  if (v !== (item.notes ?? "")) {
                    updateItem(item.id, { notes: v });
                  }
                }}
              />
            ) : item.notes ? (
              <p className="text-sm text-muted-foreground">{item.notes}</p>
            ) : null}
      </li>
    );
  }

  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        Marque o status real de cada item. Solicitar documento nao significa que
        ele foi recebido.
      </p>

      {tiers.map((tier) => {
        const tierItems = catalog.filter((i) => (i.tier ?? "recommended") === tier);
        if (tierItems.length === 0) return null;
        return (
          <section key={tier} className="space-y-2">
            <h4 className="text-sm font-medium text-foreground">
              {POP_CHECKLIST_TIER_LABELS[tier]}
            </h4>
            <ul className="space-y-3">{tierItems.map(renderItem)}</ul>
          </section>
        );
      })}

      {custom.length > 0 ? (
        <section className="space-y-2">
          <h4 className="text-sm font-medium text-foreground">Itens adicionados</h4>
          <ul className="space-y-3">{custom.map(renderItem)}</ul>
        </section>
      ) : null}

      {!readOnly ? (
        showAdd ? (
          <div className="flex flex-col gap-2 sm:flex-row">
            <Input
              value={newLabel}
              onChange={(e) => setNewLabel(e.target.value)}
              placeholder="Nome do documento ou informacao"
              inputSize="sm"
            />
            <Button type="button" size="sm" disabled={pending} onClick={addItem}>
              Adicionar
            </Button>
            <Button
              type="button"
              size="sm"
              variant="ghost"
              onClick={() => setShowAdd(false)}
            >
              Cancelar
            </Button>
          </div>
        ) : (
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setShowAdd(true)}
          >
            <Plus className="h-4 w-4" />
            Adicionar item
          </Button>
        )
      ) : null}
    </div>
  );
}