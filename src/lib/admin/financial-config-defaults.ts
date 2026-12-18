import type { FinancialConfigPageData, FinancialSettingsRow } from "@/types/admin-financial";

export const DEFAULT_FINANCIAL_SETTINGS: FinancialSettingsRow = {
  invoicePrefix: null,
  defaultDueDaysReceipt: 30,
  defaultDueDaysExpense: 15,
  defaultPaymentMethod: null,
  notes: null,
};

export function emptyFinancialConfigPageData(
  operationalCounts: FinancialConfigPageData["operationalCounts"] = {
    payments: 0,
    installments: 0,
    contracts: 0,
  }
): FinancialConfigPageData {
  return {
    settings: DEFAULT_FINANCIAL_SETTINGS,
    catalog: [],
    operationalCounts,
    configDbReady: false,
  };
}