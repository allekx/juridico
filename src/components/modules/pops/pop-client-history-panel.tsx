import Link from "next/link";
import { FileText } from "lucide-react";
import { POP_ATTENDANCE_STATUS_LABELS } from "@/constants/pops/attendance-status";
import type { PopClientHistoryItem } from "@/lib/pops/attendance-queries";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

function formatDateTime(date: Date) {
  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

interface PopClientHistoryPanelProps {
  items: PopClientHistoryItem[];
  canReadPops: boolean;
}

export function PopClientHistoryPanel({
  items,
  canReadPops,
}: PopClientHistoryPanelProps) {
  if (!canReadPops) {
    return (
      <p className="text-sm text-muted-foreground">
        Voce nao tem permissao para visualizar atendimentos POP.
      </p>
    );
  }

  if (items.length === 0) {
    return (
      <p className="text-sm text-muted-foreground">
        Nenhum atendimento POP vinculado a este cliente.
      </p>
    );
  }

  return (
    <div className="ds-surface overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Procedimento</TableHead>
            <TableHead>Area</TableHead>
            <TableHead>Data</TableHead>
            <TableHead>Responsavel</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Pendencias</TableHead>
            <TableHead className="text-right">Relatorio</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {items.map((item) => (
            <TableRow key={item.id}>
              <TableCell>
                <div className="font-medium">{item.procedureTitle}</div>
                <div className="text-xs text-muted-foreground">
                  v{item.versionLabel}
                </div>
              </TableCell>
              <TableCell>{item.areaName}</TableCell>
              <TableCell className="text-sm whitespace-nowrap">
                {formatDateTime(item.completedAt ?? item.startedAt)}
              </TableCell>
              <TableCell className="text-sm">{item.responsibleName}</TableCell>
              <TableCell>
                <Badge
                  variant={
                    item.status === "COMPLETED" ? "secondary" : "outline"
                  }
                >
                  {POP_ATTENDANCE_STATUS_LABELS[item.status]}
                </Badge>
              </TableCell>
              <TableCell className="text-sm">
                {item.pendingChecklistCount > 0 ? (
                  <span title={item.pendingSummary ?? undefined}>
                    {item.pendingChecklistCount} doc.
                    {item.pendingSummary ? ` (${item.pendingSummary})` : ""}
                  </span>
                ) : (
                  <span className="text-muted-foreground">Nenhuma</span>
                )}
              </TableCell>
              <TableCell className="text-right">
                <Button variant="outline" size="sm" asChild>
                  <Link href={`/dashboard/pops/relatorio/${item.id}`}>
                    <FileText className="h-3.5 w-3.5" />
                    Abrir
                  </Link>
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}