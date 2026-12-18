import { z } from "zod";

const paymentMethodEnum = z.enum([
  "PIX",
  "BANK_TRANSFER",
  "CREDIT_CARD",
  "DEBIT_CARD",
  "CASH",
  "CHECK",
  "BOLETO",
  "OTHER",
]);

export const financialSettingsSchema = z.object({
  invoicePrefix: z.string().max(20).optional(),
  defaultDueDaysReceipt: z.coerce.number().int().min(1).max(365),
  defaultDueDaysExpense: z.coerce.number().int().min(1).max(365),
  defaultPaymentMethod: paymentMethodEnum.optional().or(z.literal("")),
  notes: z.string().max(2000).optional(),
});

export const financialCatalogItemSchema = z.object({
  id: z.string().uuid().optional(),
  label: z.string().min(2, "Nome obrigatorio").max(255),
  description: z.string().max(500).optional(),
  amount: z.coerce.number().positive("Valor deve ser positivo"),
  direction: z.enum(["RECEIPT", "EXPENSE"]),
  category: z.string().max(100).optional(),
  sortOrder: z.coerce.number().int().min(0).max(9999).optional(),
  isActive: z
    .union([z.literal("true"), z.literal("false"), z.boolean()])
    .optional()
    .transform((v) => {
      if (v === false || v === "false") return false;
      if (v === true || v === "true") return true;
      return true;
    }),
});

export const clearFinancialOperationalSchema = z.object({
  confirm: z.literal("LIMPAR FINANCEIRO"),
});