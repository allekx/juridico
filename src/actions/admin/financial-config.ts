"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma/client";
import { withPermission } from "@/lib/auth/guards";
import {
  clearFinancialOperationalSchema,
  financialCatalogItemSchema,
  financialSettingsSchema,
} from "@/schemas/admin-financial";
import { isPrismaSchemaDriftError } from "@/lib/prisma/schema-errors";
import type { ActionResult } from "@/types/auth";

const CONFIG_DB_UNAVAILABLE =
  "Banco de dados ainda sem as tabelas de configuracao financeira. Aplique o schema (db push) no ambiente de producao.";

function mapConfigActionError(error: unknown): ActionResult {
  if (isPrismaSchemaDriftError(error)) {
    return { success: false, error: CONFIG_DB_UNAVAILABLE };
  }
  return { success: false, error: "Nao foi possivel concluir a operacao." };
}

function revalidateFinancialConfig() {
  revalidatePath("/dashboard/admin/configuracoes/financeiro");
  revalidatePath("/dashboard/financeiro");
}

export async function saveFinancialSettingsAction(
  _prev: ActionResult | null,
  formData: FormData
): Promise<ActionResult> {
  const user = await withPermission("admin:write");

  const parsed = financialSettingsSchema.safeParse({
    invoicePrefix: formData.get("invoicePrefix") || undefined,
    defaultDueDaysReceipt: formData.get("defaultDueDaysReceipt"),
    defaultDueDaysExpense: formData.get("defaultDueDaysExpense"),
    defaultPaymentMethod: formData.get("defaultPaymentMethod") || undefined,
    notes: formData.get("notes") || undefined,
  });

  if (!parsed.success) {
    return {
      success: false,
      error: parsed.error.errors[0]?.message ?? "Dados invalidos",
    };
  }

  const data = parsed.data;
  const prefix = data.invoicePrefix?.trim() || null;
  const method =
    data.defaultPaymentMethod && data.defaultPaymentMethod !== ""
      ? data.defaultPaymentMethod
      : null;

  try {
    await prisma.financialSettings.upsert({
      where: { officeId: user.officeId },
      update: {
        invoicePrefix: prefix,
        defaultDueDaysReceipt: data.defaultDueDaysReceipt,
        defaultDueDaysExpense: data.defaultDueDaysExpense,
        defaultPaymentMethod: method,
        notes: data.notes?.trim() || null,
      },
      create: {
        officeId: user.officeId,
        invoicePrefix: prefix,
        defaultDueDaysReceipt: data.defaultDueDaysReceipt,
        defaultDueDaysExpense: data.defaultDueDaysExpense,
        defaultPaymentMethod: method,
        notes: data.notes?.trim() || null,
      },
    });
  } catch (error) {
    return mapConfigActionError(error);
  }

  revalidateFinancialConfig();
  return { success: true };
}

export async function saveFinancialCatalogItemAction(
  _prev: ActionResult<{ id: string }> | null,
  formData: FormData
): Promise<ActionResult<{ id: string }>> {
  const user = await withPermission("admin:write");

  const parsed = financialCatalogItemSchema.safeParse({
    id: formData.get("id") || undefined,
    label: formData.get("label"),
    description: formData.get("description") || undefined,
    amount: formData.get("amount"),
    direction: formData.get("direction"),
    category: formData.get("category") || undefined,
    sortOrder: formData.get("sortOrder") || 0,
    isActive: formData.get("isActive") ?? "true",
  });

  if (!parsed.success) {
    return {
      success: false,
      error: parsed.error.errors[0]?.message ?? "Dados invalidos",
    };
  }

  const data = parsed.data;

  try {
    if (data.id) {
      const existing = await prisma.financialCatalogItem.findFirst({
        where: { id: data.id, officeId: user.officeId },
      });
      if (!existing) {
        return { success: false, error: "Item nao encontrado" };
      }

      await prisma.financialCatalogItem.update({
        where: { id: data.id },
        data: {
          label: data.label.trim(),
          description: data.description?.trim() || null,
          amount: data.amount,
          direction: data.direction,
          category: data.category?.trim() || null,
          sortOrder: data.sortOrder ?? 0,
          isActive: data.isActive ?? true,
        },
      });

      revalidateFinancialConfig();
      return { success: true, data: { id: data.id } };
    }

    const created = await prisma.financialCatalogItem.create({
      data: {
        officeId: user.officeId,
        label: data.label.trim(),
        description: data.description?.trim() || null,
        amount: data.amount,
        direction: data.direction,
        category: data.category?.trim() || null,
        sortOrder: data.sortOrder ?? 0,
        isActive: data.isActive ?? true,
      },
    });

    revalidateFinancialConfig();
    return { success: true, data: { id: created.id } };
  } catch (error) {
    return mapConfigActionError(error);
  }
}

export async function deleteFinancialCatalogItemAction(
  itemId: string
): Promise<ActionResult> {
  const user = await withPermission("admin:write");

  try {
    const existing = await prisma.financialCatalogItem.findFirst({
      where: { id: itemId, officeId: user.officeId },
    });
    if (!existing) {
      return { success: false, error: "Item nao encontrado" };
    }

    await prisma.financialCatalogItem.delete({ where: { id: itemId } });
    revalidateFinancialConfig();
    return { success: true };
  } catch (error) {
    return mapConfigActionError(error);
  }
}

export async function clearFinancialOperationalAction(
  _prev: ActionResult | null,
  formData: FormData
): Promise<ActionResult> {
  const user = await withPermission("admin:write");

  const parsed = clearFinancialOperationalSchema.safeParse({
    confirm: formData.get("confirm"),
  });

  if (!parsed.success) {
    return {
      success: false,
      error: 'Digite exatamente "LIMPAR FINANCEIRO" para confirmar.',
    };
  }

  await prisma.$transaction([
    prisma.payment.deleteMany({ where: { officeId: user.officeId } }),
    prisma.installment.deleteMany({ where: { officeId: user.officeId } }),
    prisma.contract.deleteMany({ where: { officeId: user.officeId } }),
  ]);

  revalidateFinancialConfig();
  return { success: true };
}