"use client";

import { useActionState, useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogBody,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import { createPaymentAction } from "@/actions/financial";
import { PAYMENT_METHOD_LABELS } from "@/constants/financial";
import type { FinancialCatalogItemRow } from "@/types/admin-financial";
import type { FinancialSelectOption } from "@/types/financial";
import type { ActionResult } from "@/types/auth";

interface PaymentFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  direction: "RECEIPT" | "EXPENSE";
  clients: FinancialSelectOption[];
  contracts: FinancialSelectOption[];
  cases: FinancialSelectOption[];
  defaultClientId?: string;
  catalogItems?: FinancialCatalogItemRow[];
}

export function PaymentFormDialog({
  open,
  onOpenChange,
  direction,
  clients,
  contracts,
  cases,
  defaultClientId,
  catalogItems = [],
}: PaymentFormDialogProps) {
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");

  const [state, formAction, isPending] = useActionState<
    ActionResult<{ id: string }> | null,
    FormData
  >(createPaymentAction, null);

  useEffect(() => {
    if (state?.success) {
      onOpenChange(false);
      window.location.reload();
    }
  }, [state?.success, onOpenChange]);

  useEffect(() => {
    if (!open) {
      setAmount("");
      setDescription("");
    }
  }, [open]);

  function applyCatalogPreset(catalogId: string) {
    const item = catalogItems.find((c) => c.id === catalogId);
    if (!item) return;
    setAmount(String(item.amount));
    setDescription(item.description?.trim() || item.label);
  }

  const title = direction === "RECEIPT" ? "Novo recebimento" : "Novo pagamento";

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent size="lg" className="max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
        </DialogHeader>

        <form action={formAction}>
          <input type="hidden" name="direction" value={direction} />

          <DialogBody className="space-y-5">
          {state?.error && (
            <p className="text-sm text-destructive">{state.error}</p>
          )}

          {catalogItems.length > 0 && (
            <div className="ds-input-group">
              <Label htmlFor="catalogPreset">Valor configurado (opcional)</Label>
              <Select
                id="catalogPreset"
                defaultValue=""
                disabled={isPending}
                onChange={(e) => {
                  if (e.target.value) applyCatalogPreset(e.target.value);
                }}
              >
                <option value="">Selecione um modelo</option>
                {catalogItems.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.label} — R$ {item.amount.toFixed(2)}
                  </option>
                ))}
              </Select>
            </div>
          )}

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="ds-input-group">
              <Label htmlFor="clientId">Cliente</Label>
              <Select
                id="clientId"
                name="clientId"
                defaultValue={defaultClientId ?? ""}
                required
                disabled={isPending}
              >
                <option value="">Selecione</option>
                {clients.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.label}
                  </option>
                ))}
              </Select>
            </div>

            <div className="ds-input-group">
              <Label htmlFor="amount">Valor (R$)</Label>
              <Input
                id="amount"
                name="amount"
                type="number"
                step="0.01"
                min="0.01"
                required
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                disabled={isPending}
              />
            </div>
          </div>

          <div className="ds-input-group">
            <Label htmlFor="description">Descrição</Label>
            <Input
              id="description"
              name="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder={
                direction === "RECEIPT"
                  ? "Honorarios, custas..."
                  : "Custas, despesas..."
              }
              disabled={isPending}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="ds-input-group">
              <Label htmlFor="dueDate">Vencimento</Label>
              <Input
                id="dueDate"
                name="dueDate"
                type="date"
                required
                disabled={isPending}
              />
            </div>

            <div className="ds-input-group">
              <Label htmlFor="status">Status</Label>
              <Select
                id="status"
                name="status"
                defaultValue="PENDING"
                disabled={isPending}
              >
                <option value="PENDING">Pendente</option>
                <option value="PAID">Pago</option>
              </Select>
            </div>

            <div className="ds-input-group">
              <Label htmlFor="method">Forma</Label>
              <Select id="method" name="method" disabled={isPending}>
                <option value="">Nenhum</option>
                {Object.entries(PAYMENT_METHOD_LABELS).map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </Select>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="ds-input-group">
              <Label htmlFor="contractId">Contrato (opcional)</Label>
              <Select id="contractId" name="contractId" disabled={isPending}>
                <option value="">Nenhum</option>
                {contracts.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.label}
                  </option>
                ))}
              </Select>
            </div>

            <div className="ds-input-group">
              <Label htmlFor="caseId">Processo (opcional)</Label>
              <Select id="caseId" name="caseId" disabled={isPending}>
                <option value="">Nenhum</option>
                {cases.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.label}
                  </option>
                ))}
              </Select>
            </div>
          </div>

          <div className="ds-input-group">
            <Label htmlFor="notes">Observações</Label>
            <Textarea id="notes" name="notes" rows={2} disabled={isPending} />
          </div>
          </DialogBody>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={isPending}
            >
              Cancelar
            </Button>
            <Button type="submit" disabled={isPending}>
              {isPending && <Loader2 className="h-4 w-4 animate-spin" />}
              Registrar
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
