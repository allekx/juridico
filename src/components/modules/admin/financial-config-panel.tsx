"use client";

import { useActionState, useEffect, useState, useTransition } from "react";
import { Loader2, Pencil, Plus, Trash2 } from "lucide-react";
import {
  clearFinancialOperationalAction,
  deleteFinancialCatalogItemAction,
  saveFinancialCatalogItemAction,
  saveFinancialSettingsAction,
} from "@/actions/admin/financial-config";
import { PAYMENT_METHOD_LABELS } from "@/constants/financial";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogBody,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatCurrency } from "@/lib/financial/format";
import type { FinancialConfigPageData, FinancialCatalogItemRow } from "@/types/admin-financial";
import type { ActionResult } from "@/types/auth";

interface FinancialConfigPanelProps {
  data: FinancialConfigPageData;
  canWrite: boolean;
}

export function FinancialConfigPanel({ data, canWrite }: FinancialConfigPanelProps) {
  const [settingsState, settingsAction, settingsPending] = useActionState<
    ActionResult | null,
    FormData
  >(saveFinancialSettingsAction, null);

  const [clearState, clearAction, clearPending] = useActionState<
    ActionResult | null,
    FormData
  >(clearFinancialOperationalAction, null);

  const [catalogOpen, setCatalogOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<FinancialCatalogItemRow | null>(
    null
  );

  useEffect(() => {
    if (clearState?.success) {
      window.location.reload();
    }
  }, [clearState?.success]);

  const totalOperational =
    data.operationalCounts.payments +
    data.operationalCounts.installments +
    data.operationalCounts.contracts;

  const formsDisabled = !canWrite || !data.configDbReady;

  return (
    <div className="space-y-8">
      {!data.configDbReady && (
        <Card className="border-warning/50 bg-warning/5">
          <CardContent className="py-4 text-sm text-muted-foreground">
            <p className="font-medium text-foreground">
              Configuracao financeira indisponivel neste ambiente
            </p>
            <p className="mt-1">
              O banco de dados de producao ainda nao recebeu a atualizacao das
              tabelas de configuracao. A equipe tecnica deve aplicar o schema
              (Prisma db push ou migrate) e publicar novamente. Voce pode
              continuar usando o restante do painel normalmente.
            </p>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Parametros gerais</CardTitle>
        </CardHeader>
        <CardContent>
          <form action={settingsAction} className="space-y-4">
            {settingsState?.error && (
              <p className="text-sm text-destructive">{settingsState.error}</p>
            )}
            {settingsState?.success && (
              <p className="text-sm text-muted-foreground">Parametros salvos.</p>
            )}

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="ds-input-group">
                <Label htmlFor="invoicePrefix">Prefixo da numeracao (recebimentos)</Label>
                <Input
                  id="invoicePrefix"
                  name="invoicePrefix"
                  defaultValue={data.settings.invoicePrefix ?? ""}
                  placeholder="NF"
                  disabled={formsDisabled || settingsPending}
                />
                <p className="text-2xs text-muted-foreground">
                  Ex.: prefixo &quot;NF&quot; gera NF-2026-0001
                </p>
              </div>

              <div className="ds-input-group">
                <Label htmlFor="defaultPaymentMethod">Forma de pagamento padrao</Label>
                <Select
                  id="defaultPaymentMethod"
                  name="defaultPaymentMethod"
                  defaultValue={data.settings.defaultPaymentMethod ?? ""}
                  disabled={formsDisabled || settingsPending}
                >
                  <option value="">Nenhuma</option>
                  {Object.entries(PAYMENT_METHOD_LABELS).map(([value, label]) => (
                    <option key={value} value={value}>
                      {label}
                    </option>
                  ))}
                </Select>
              </div>

              <div className="ds-input-group">
                <Label htmlFor="defaultDueDaysReceipt">
                  Vencimento padrao - recebimentos (dias)
                </Label>
                <Input
                  id="defaultDueDaysReceipt"
                  name="defaultDueDaysReceipt"
                  type="number"
                  min={1}
                  max={365}
                  defaultValue={data.settings.defaultDueDaysReceipt}
                  disabled={formsDisabled || settingsPending}
                />
              </div>

              <div className="ds-input-group">
                <Label htmlFor="defaultDueDaysExpense">
                  Vencimento padrao - pagamentos (dias)
                </Label>
                <Input
                  id="defaultDueDaysExpense"
                  name="defaultDueDaysExpense"
                  type="number"
                  min={1}
                  max={365}
                  defaultValue={data.settings.defaultDueDaysExpense}
                  disabled={formsDisabled || settingsPending}
                />
              </div>
            </div>

            <div className="ds-input-group">
              <Label htmlFor="notes">Observacoes internas</Label>
              <Textarea
                id="notes"
                name="notes"
                rows={3}
                defaultValue={data.settings.notes ?? ""}
                disabled={formsDisabled || settingsPending}
              />
            </div>

            {canWrite && data.configDbReady && (
              <Button type="submit" disabled={settingsPending}>
                {settingsPending && <Loader2 className="h-4 w-4 animate-spin" />}
                Salvar parametros
              </Button>
            )}
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between gap-4">
          <div>
            <CardTitle className="text-base">Valores padrao</CardTitle>
            <p className="mt-1 text-sm text-muted-foreground">
              Modelos usados ao criar recebimentos e pagamentos no modulo Financeiro.
            </p>
          </div>
          {canWrite && data.configDbReady && (
            <Button
              size="sm"
              onClick={() => {
                setEditingItem(null);
                setCatalogOpen(true);
              }}
            >
              <Plus className="h-4 w-4" />
              Novo valor
            </Button>
          )}
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nome</TableHead>
                <TableHead>Tipo</TableHead>
                <TableHead>Categoria</TableHead>
                <TableHead className="text-right">Valor</TableHead>
                <TableHead>Status</TableHead>
                {canWrite && <TableHead className="w-24" />}
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.catalog.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={canWrite ? 6 : 5}
                    className="py-10 text-center text-muted-foreground"
                  >
                    Nenhum valor configurado. Cadastre honorarios, custas e outros modelos.
                  </TableCell>
                </TableRow>
              ) : (
                data.catalog.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell>
                      <p className="font-medium">{item.label}</p>
                      {item.description && (
                        <p className="text-xs text-muted-foreground">
                          {item.description}
                        </p>
                      )}
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">
                        {item.direction === "RECEIPT" ? "Recebimento" : "Pagamento"}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {item.category ?? "-"}
                    </TableCell>
                    <TableCell className="text-right font-mono text-sm">
                      {formatCurrency(item.amount)}
                    </TableCell>
                    <TableCell>
                      <Badge variant={item.isActive ? "success" : "muted"}>
                        {item.isActive ? "Ativo" : "Inativo"}
                      </Badge>
                    </TableCell>
                    {canWrite && (
                      <TableCell>
                        <div className="flex justify-end gap-1">
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            onClick={() => {
                              setEditingItem(item);
                              setCatalogOpen(true);
                            }}
                          >
                            <Pencil className="h-4 w-4" />
                          </Button>
                          <DeleteCatalogButton itemId={item.id} />
                        </div>
                      </TableCell>
                    )}
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {canWrite && data.configDbReady && (
        <Card className="border-destructive/30">
          <CardHeader>
            <CardTitle className="text-base text-destructive">
              Limpar lancamentos operacionais
            </CardTitle>
            <p className="text-sm text-muted-foreground">
              Remove contratos, parcelas e recebimentos/pagamentos ja registrados no modulo
              Financeiro. Nao altera esta configuracao nem clientes.
            </p>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm">
              Atualmente:{" "}
              <strong>{data.operationalCounts.contracts}</strong> contrato(s),{" "}
              <strong>{data.operationalCounts.installments}</strong> parcela(s),{" "}
              <strong>{data.operationalCounts.payments}</strong> lancamento(s).
            </p>

            {totalOperational === 0 ? (
              <p className="text-sm text-muted-foreground">
                Nenhum lancamento operacional para remover.
              </p>
            ) : (
              <form action={clearAction} className="flex flex-col gap-3 sm:max-w-md">
                {clearState?.error && (
                  <p className="text-sm text-destructive">{clearState.error}</p>
                )}
                <div className="ds-input-group">
                  <Label htmlFor="confirm">Confirmacao</Label>
                  <Input
                    id="confirm"
                    name="confirm"
                    placeholder="Digite: LIMPAR FINANCEIRO"
                    autoComplete="off"
                  />
                </div>
                <Button
                  type="submit"
                  variant="destructive"
                  disabled={clearPending}
                >
                  {clearPending && <Loader2 className="h-4 w-4 animate-spin" />}
                  Limpar lancamentos
                </Button>
              </form>
            )}
          </CardContent>
        </Card>
      )}

      <CatalogItemDialog
        open={catalogOpen}
        onOpenChange={setCatalogOpen}
        item={editingItem}
      />
    </div>
  );
}

function DeleteCatalogButton({ itemId }: { itemId: string }) {
  const [pending, start] = useTransition();

  return (
    <Button
      type="button"
      variant="ghost"
      size="sm"
      disabled={pending}
      onClick={() => {
        if (!confirm("Excluir este valor padrao?")) return;
        start(async () => {
          await deleteFinancialCatalogItemAction(itemId);
          window.location.reload();
        });
      }}
    >
      {pending ? (
        <Loader2 className="h-4 w-4 animate-spin" />
      ) : (
        <Trash2 className="h-4 w-4 text-destructive" />
      )}
    </Button>
  );
}

function CatalogItemDialog({
  open,
  onOpenChange,
  item,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  item: FinancialCatalogItemRow | null;
}) {
  const [isActive, setIsActive] = useState(item?.isActive ?? true);

  const [state, formAction, isPending] = useActionState<
    ActionResult<{ id: string }> | null,
    FormData
  >(saveFinancialCatalogItemAction, null);

  useEffect(() => {
    if (open) setIsActive(item?.isActive ?? true);
  }, [open, item]);

  useEffect(() => {
    if (state?.success) {
      onOpenChange(false);
      window.location.reload();
    }
  }, [state?.success, onOpenChange]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{item ? "Editar valor" : "Novo valor padrao"}</DialogTitle>
        </DialogHeader>
        <form action={formAction}>
          {item && <input type="hidden" name="id" value={item.id} />}
          <DialogBody className="space-y-4">
            {state?.error && (
              <p className="text-sm text-destructive">{state.error}</p>
            )}
            <div className="ds-input-group">
              <Label htmlFor="label">Nome</Label>
              <Input
                id="label"
                name="label"
                defaultValue={item?.label ?? ""}
                required
                disabled={isPending}
              />
            </div>
            <div className="ds-input-group">
              <Label htmlFor="description">Descricao (opcional)</Label>
              <Input
                id="description"
                name="description"
                defaultValue={item?.description ?? ""}
                disabled={isPending}
              />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="ds-input-group">
                <Label htmlFor="amount">Valor (R$)</Label>
                <Input
                  id="amount"
                  name="amount"
                  type="number"
                  step="0.01"
                  min="0.01"
                  defaultValue={item?.amount ?? ""}
                  required
                  disabled={isPending}
                />
              </div>
              <div className="ds-input-group">
                <Label htmlFor="direction">Tipo</Label>
                <Select
                  id="direction"
                  name="direction"
                  defaultValue={item?.direction ?? "RECEIPT"}
                  disabled={isPending}
                >
                  <option value="RECEIPT">Recebimento</option>
                  <option value="EXPENSE">Pagamento</option>
                </Select>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="ds-input-group">
                <Label htmlFor="category">Categoria</Label>
                <Input
                  id="category"
                  name="category"
                  defaultValue={item?.category ?? ""}
                  disabled={isPending}
                />
              </div>
              <div className="ds-input-group">
                <Label htmlFor="sortOrder">Ordem</Label>
                <Input
                  id="sortOrder"
                  name="sortOrder"
                  type="number"
                  min={0}
                  defaultValue={item?.sortOrder ?? 0}
                  disabled={isPending}
                />
              </div>
            </div>
            <label className="flex items-center gap-2 text-sm">
              <input type="hidden" name="isActive" value={isActive ? "true" : "false"} />
              <input
                type="checkbox"
                checked={isActive}
                onChange={(e) => setIsActive(e.target.checked)}
                disabled={isPending}
              />
              Ativo (disponivel nos formularios)
            </label>
          </DialogBody>
          <DialogFooter>
            <Button type="submit" disabled={isPending}>
              {isPending && <Loader2 className="h-4 w-4 animate-spin" />}
              Salvar
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}