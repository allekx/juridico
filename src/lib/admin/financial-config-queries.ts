import { prisma } from "@/lib/prisma/client";
import type {
  FinancialCatalogItemRow,
  FinancialConfigPageData,
  FinancialSettingsRow,
} from "@/types/admin-financial";

function decimalToNumber(value: { toString(): string }): number {
  return Number(value.toString());
}

export async function getOrCreateFinancialSettings(
  officeId: string
): Promise<FinancialSettingsRow> {
  const row = await prisma.financialSettings.upsert({
    where: { officeId },
    update: {},
    create: { officeId },
  });

  return {
    invoicePrefix: row.invoicePrefix,
    defaultDueDaysReceipt: row.defaultDueDaysReceipt,
    defaultDueDaysExpense: row.defaultDueDaysExpense,
    defaultPaymentMethod: row.defaultPaymentMethod,
    notes: row.notes,
  };
}

export async function getFinancialCatalogItems(
  officeId: string,
  options?: { direction?: "RECEIPT" | "EXPENSE"; activeOnly?: boolean }
): Promise<FinancialCatalogItemRow[]> {
  const items = await prisma.financialCatalogItem.findMany({
    where: {
      officeId,
      ...(options?.direction ? { direction: options.direction } : {}),
      ...(options?.activeOnly ? { isActive: true } : {}),
    },
    orderBy: [{ sortOrder: "asc" }, { label: "asc" }],
  });

  return items.map((item) => ({
    id: item.id,
    label: item.label,
    description: item.description,
    amount: decimalToNumber(item.amount),
    direction: item.direction,
    category: item.category,
    sortOrder: item.sortOrder,
    isActive: item.isActive,
  }));
}

export async function getFinancialConfigPageData(
  officeId: string
): Promise<FinancialConfigPageData> {
  const [settings, catalog, payments, installments, contracts] = await Promise.all([
    getOrCreateFinancialSettings(officeId),
    getFinancialCatalogItems(officeId),
    prisma.payment.count({ where: { officeId } }),
    prisma.installment.count({ where: { officeId } }),
    prisma.contract.count({ where: { officeId } }),
  ]);

  return {
    settings,
    catalog,
    operationalCounts: { payments, installments, contracts },
  };
}

export async function getFinancialInvoicePrefix(
  officeId: string
): Promise<string | null> {
  const row = await prisma.financialSettings.findUnique({
    where: { officeId },
    select: { invoicePrefix: true },
  });
  return row?.invoicePrefix?.trim() || null;
}