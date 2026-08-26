"use client";

import Link from "next/link";
import { useCallback, useState, useTransition } from "react";
import { GripVertical } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { updateLeadStatusAction } from "@/actions/crm/leads";
import { updateCaseStatusAction } from "@/actions/crm/cases";
import {
  LEAD_STATUS_LABELS,
  LEAD_SOURCE_LABELS,
  CASE_PRIORITY_LABELS,
  CASE_PRIORITY_VARIANT,
} from "@/constants/crm";
import type {
  CrmKanbanCaseCard,
  CrmKanbanLeadCard,
  CrmCaseStatusOption,
} from "@/types/crm";
import type { LeadStatus } from "@prisma/client";

interface LeadsKanbanProps {
  columns: Record<LeadStatus, CrmKanbanLeadCard[]>;
  canWrite?: boolean;
}

export function LeadsKanban({
  columns: initialColumns,
  canWrite = true,
}: LeadsKanbanProps) {
  const [columns, setColumns] = useState(initialColumns);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const moveCardLocally = useCallback(
    (leadId: string, fromStatus: LeadStatus, toStatus: LeadStatus) => {
      if (fromStatus === toStatus) return;

      setColumns((prev) => {
        let movedCard: CrmKanbanLeadCard | null = null;

        const without = Object.fromEntries(
          (Object.keys(prev) as LeadStatus[]).map((status) => {
            if (status !== fromStatus) return [status, prev[status]];
            const card = prev[status].find((item) => item.id === leadId);
            if (card) movedCard = card;
            return [status, prev[status].filter((item) => item.id !== leadId)];
          })
        ) as Record<LeadStatus, CrmKanbanLeadCard[]>;

        if (!movedCard) return prev;

        return {
          ...without,
          [toStatus]: [movedCard, ...without[toStatus]],
        };
      });
    },
    []
  );

  function handleDrop(toStatus: LeadStatus, leadId: string) {
    if (!canWrite || isPending) return;

    const fromStatus = (Object.keys(columns) as LeadStatus[]).find((status) =>
      columns[status].some((card) => card.id === leadId)
    );

    if (!fromStatus || fromStatus === toStatus) return;

    setError(null);
    const snapshot = columns;
    moveCardLocally(leadId, fromStatus, toStatus);

    startTransition(async () => {
      const result = await updateLeadStatusAction(leadId, toStatus, {
        fromKanban: true,
      });

      if (!result.success) {
        setColumns(snapshot);
        setError(result.error ?? "Erro ao salvar");
      }
    });
  }

  return (
    <div className="space-y-4">
      {error && (
        <div className="rounded-md border border-destructive/20 bg-destructive/5 px-4 py-2 text-sm text-destructive">
          {error}
        </div>
      )}

      <div className="flex gap-4 overflow-x-auto pb-4">
        {(Object.keys(columns) as LeadStatus[]).map((status) => {
          const cards = columns[status];
          return (
            <KanbanColumn
              key={status}
              title={LEAD_STATUS_LABELS[status]}
              count={cards.length}
              onDrop={(id) => handleDrop(status, id)}
              disabled={isPending || !canWrite}
            >
              {cards.map((card) => (
                <KanbanCard
                  key={card.id}
                  id={card.id}
                  href={`/dashboard/crm/leads/${card.id}`}
                  draggable={canWrite}
                  disabled={isPending}
                >
                  <p className="font-medium leading-snug">{card.name}</p>
                  {card.interestArea && (
                    <p className="mt-1 text-xs text-muted-foreground">
                      {card.interestArea}
                    </p>
                  )}
                  <div className="mt-2 flex flex-wrap gap-1">
                    <Badge variant="muted" className="text-2xs">
                      {LEAD_SOURCE_LABELS[card.source]}
                    </Badge>
                    {card.assignedToName && (
                      <Badge variant="outline" className="text-2xs">
                        {card.assignedToName}
                      </Badge>
                    )}
                  </div>
                </KanbanCard>
              ))}
            </KanbanColumn>
          );
        })}
      </div>
    </div>
  );
}

interface CasesKanbanProps {
  statuses: CrmCaseStatusOption[];
  cards: CrmKanbanCaseCard[];
  canWrite?: boolean;
}

export function CasesKanban({
  statuses,
  cards: initialCards,
  canWrite = true,
}: CasesKanbanProps) {
  const [cards, setCards] = useState(initialCards);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const cardsByStatus = new Map<string, CrmKanbanCaseCard[]>();
  for (const card of cards) {
    const bucket = cardsByStatus.get(card.statusId);
    if (bucket) bucket.push(card);
    else cardsByStatus.set(card.statusId, [card]);
  }

  function handleDrop(statusId: string, caseId: string) {
    if (!canWrite || isPending) return;

    const current = cards.find((card) => card.id === caseId);
    if (!current || current.statusId === statusId) return;

    setError(null);
    const snapshot = cards;
    setCards((prev) =>
      prev.map((card) =>
        card.id === caseId ? { ...card, statusId } : card
      )
    );

    startTransition(async () => {
      const result = await updateCaseStatusAction(caseId, statusId, undefined, {
        fromKanban: true,
      });

      if (!result.success) {
        setCards(snapshot);
        setError(result.error ?? "Erro ao salvar");
      }
    });
  }

  return (
    <div className="space-y-4">
      {error && (
        <div className="rounded-md border border-destructive/20 bg-destructive/5 px-4 py-2 text-sm text-destructive">
          {error}
        </div>
      )}

      <div className="flex gap-4 overflow-x-auto pb-4">
        {statuses.map((status) => {
          const columnCards = cardsByStatus.get(status.id) ?? [];
          return (
            <KanbanColumn
              key={status.id}
              title={status.name}
              count={columnCards.length}
              color={status.color}
              onDrop={(id) => handleDrop(status.id, id)}
              disabled={isPending || !canWrite}
            >
              {columnCards.map((card) => (
                <KanbanCard
                  key={card.id}
                  id={card.id}
                  draggable={canWrite}
                  disabled={isPending}
                >
                  <p className="font-medium leading-snug">{card.title}</p>
                  {card.caseNumber && (
                    <p className="mt-0.5 font-mono text-xs text-muted-foreground">
                      {card.caseNumber}
                    </p>
                  )}
                  <p className="mt-1 text-xs text-muted-foreground">
                    {card.clientName}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1">
                    <Badge
                      variant={CASE_PRIORITY_VARIANT[card.priority]}
                      className="text-2xs"
                    >
                      {CASE_PRIORITY_LABELS[card.priority]}
                    </Badge>
                    <Badge variant="outline" className="text-2xs">
                      {card.lawyerName}
                    </Badge>
                  </div>
                </KanbanCard>
              ))}
            </KanbanColumn>
          );
        })}
      </div>
    </div>
  );
}

function KanbanColumn({
  title,
  count,
  color,
  children,
  onDrop,
  disabled,
}: {
  title: string;
  count: number;
  color?: string;
  children: React.ReactNode;
  onDrop: (id: string) => void;
  disabled?: boolean;
}) {
  return (
    <div
      className="flex w-72 shrink-0 flex-col rounded-lg border border-border/60 bg-muted/20"
      onDragOver={(e) => {
        e.preventDefault();
        e.currentTarget.classList.add("ring-2", "ring-gold/30");
      }}
      onDragLeave={(e) => {
        e.currentTarget.classList.remove("ring-2", "ring-gold/30");
      }}
      onDrop={(e) => {
        e.preventDefault();
        e.currentTarget.classList.remove("ring-2", "ring-gold/30");
        const id = e.dataTransfer.getData("text/plain");
        if (id) onDrop(id);
      }}
    >
      <div className="flex items-center gap-2 border-b border-border/60 px-4 py-3">
        {color && (
          <span
            className="h-2.5 w-2.5 rounded-full"
            style={{ backgroundColor: color }}
          />
        )}
        <h3 className="text-sm font-semibold">{title}</h3>
        <span className="ml-auto rounded-full bg-muted px-2 py-0.5 text-xs text-muted-foreground">
          {count}
        </span>
      </div>
      <div
        className={`flex flex-1 flex-col gap-2 p-3 min-h-[200px] ${disabled ? "opacity-60" : ""}`}
      >
        {children}
      </div>
    </div>
  );
}

function KanbanCard({
  id,
  href,
  children,
  draggable,
  disabled,
}: {
  id: string;
  href?: string;
  children: React.ReactNode;
  draggable?: boolean;
  disabled?: boolean;
}) {
  return (
    <Card
      variant="default"
      className={`cursor-grab active:cursor-grabbing ${disabled ? "pointer-events-none" : ""}`}
      draggable={draggable}
      onDragStart={(e) => {
        e.dataTransfer.setData("text/plain", id);
        e.dataTransfer.effectAllowed = "move";
      }}
    >
      <CardContent className="flex gap-2 p-3">
        {draggable && (
          <GripVertical className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground/50" />
        )}
        <div className="min-w-0 flex-1">
          {href ? (
            <Link href={href} className="block hover:text-primary">
              {children}
            </Link>
          ) : (
            children
          )}
        </div>
      </CardContent>
    </Card>
  );
}
