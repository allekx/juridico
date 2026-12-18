/**
 * Cria apenas as tabelas de configuracao financeira (sem db push completo).
 */

import { assertDatabaseEnv } from "./load-env";
import { PrismaClient } from "@prisma/client";

assertDatabaseEnv();

function useDirectSessionUrl(): void {
  const current = process.env.DIRECT_URL;
  if (
    current &&
    !current.includes("[SENSITIVE]") &&
    current.startsWith("postgresql")
  ) {
    process.env.DATABASE_URL = current;
    return;
  }

  const pooled = process.env.DATABASE_URL;
  if (!pooled || pooled.includes("[SENSITIVE]")) {
    throw new Error("DATABASE_URL indisponivel para aplicar schema.");
  }

  const direct = pooled
    .replace(":6543/", ":5432/")
    .replace(/[?&]pgbouncer=true&?/g, "?")
    .replace(/[?&]connection_limit=\d+&?/g, "")
    .replace(/\?&/g, "?")
    .replace(/\?$/, "");

  process.env.DATABASE_URL = direct;
  process.env.DIRECT_URL = direct;
}

useDirectSessionUrl();

const prisma = new PrismaClient();

const STATEMENTS = [
  `CREATE TABLE IF NOT EXISTS "financial_settings" (
    "id" UUID NOT NULL,
    "office_id" UUID NOT NULL,
    "invoice_prefix" VARCHAR(20),
    "default_due_days_receipt" INTEGER NOT NULL DEFAULT 30,
    "default_due_days_expense" INTEGER NOT NULL DEFAULT 15,
    "default_payment_method" "PaymentMethod",
    "notes" TEXT,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "financial_settings_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "financial_settings_office_id_fkey" FOREIGN KEY ("office_id") REFERENCES "offices"("id") ON DELETE CASCADE ON UPDATE CASCADE
  )`,
  `CREATE UNIQUE INDEX IF NOT EXISTS "financial_settings_office_id_key" ON "financial_settings"("office_id")`,
  `CREATE TABLE IF NOT EXISTS "financial_catalog_items" (
    "id" UUID NOT NULL,
    "office_id" UUID NOT NULL,
    "label" VARCHAR(255) NOT NULL,
    "description" VARCHAR(500),
    "amount" DECIMAL(12,2) NOT NULL,
    "direction" "PaymentDirection" NOT NULL,
    "category" VARCHAR(100),
    "sort_order" INTEGER NOT NULL DEFAULT 0,
    "is_active" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "financial_catalog_items_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "financial_catalog_items_office_id_fkey" FOREIGN KEY ("office_id") REFERENCES "offices"("id") ON DELETE CASCADE ON UPDATE CASCADE
  )`,
  `CREATE INDEX IF NOT EXISTS "financial_catalog_items_office_id_idx" ON "financial_catalog_items"("office_id")`,
  `CREATE INDEX IF NOT EXISTS "financial_catalog_items_office_id_direction_idx" ON "financial_catalog_items"("office_id", "direction")`,
  `CREATE INDEX IF NOT EXISTS "financial_catalog_items_office_id_is_active_idx" ON "financial_catalog_items"("office_id", "is_active")`,
];

async function main() {
  for (const sql of STATEMENTS) {
    await prisma.$executeRawUnsafe(sql);
  }

  const count = await prisma.financialSettings.count();
  console.log(`OK: tabelas de configuracao financeira prontas (settings: ${count}).`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());