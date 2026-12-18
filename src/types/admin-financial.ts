import type { PaymentDirection, PaymentMethod } from "@prisma/client";

export interface FinancialSettingsRow {
  invoicePrefix: string | null;
  defaultDueDaysReceipt: number;
  defaultDueDaysExpense: number;
  defaultPaymentMethod: PaymentMethod | null;
  notes: string | null;
}

export interface FinancialCatalogItemRow {
  id: string;
  label: string;
  description: string | null;
  amount: number;
  direction: PaymentDirection;
  category: string | null;
  sortOrder: number;
  isActive: boolean;
}

export interface FinancialConfigPageData {
  settings: FinancialSettingsRow;
  catalog: FinancialCatalogItemRow[];
  operationalCounts: {
    payments: number;
    installments: number;
    contracts: number;
  };
  /** false quando tabelas de configuracao ainda nao existem no banco (deploy sem db push). */
  configDbReady: boolean;
}