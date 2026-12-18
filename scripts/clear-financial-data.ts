/**
 * Remove apenas lancamentos financeiros operacionais do escritorio
 * (pagamentos, parcelas, contratos). Mantem clientes, casos e catalogo/config.
 *
 * PowerShell:
 *   $env:CONFIRM="CLEAR_FINANCIAL_DATA"; npm run db:clear-financial -- --dry-run
 *   $env:CONFIRM="CLEAR_FINANCIAL_DATA"; npm run db:clear-financial
 */

import { assertDatabaseEnv } from "./load-env";
import { PrismaClient } from "@prisma/client";
import { pingAppRevalidate } from "./ping-app-revalidate";

assertDatabaseEnv();
const prisma = new PrismaClient();

async function resolveOfficeId(): Promise<string> {
  const slug = process.env.DEFAULT_OFFICE_SLUG;
  if (slug) {
    const office = await prisma.office.findUnique({
      where: { slug },
      select: { id: true, name: true },
    });
    if (office) {
      console.log(`Escritorio: ${office.name}`);
      return office.id;
    }
  }

  const office = await prisma.office.findFirst({
    where: { isActive: true },
    orderBy: { createdAt: "asc" },
    select: { id: true, name: true },
  });

  if (!office) throw new Error("Nenhum escritorio encontrado.");
  console.log(`Escritorio: ${office.name}`);
  return office.id;
}

async function main() {
  const dryRun = process.argv.includes("--dry-run");

  if (!dryRun && process.env.CONFIRM !== "CLEAR_FINANCIAL_DATA") {
    console.error(
      "Confirme com: CONFIRM=CLEAR_FINANCIAL_DATA npm run db:clear-financial"
    );
    process.exit(1);
  }

  const officeId = await resolveOfficeId();

  const counts = {
    payments: await prisma.payment.count({ where: { officeId } }),
    installments: await prisma.installment.count({ where: { officeId } }),
    contracts: await prisma.contract.count({ where: { officeId } }),
  };

  console.log(dryRun ? "\n[DRY RUN]\n" : "\nRemovendo:\n");
  console.table(counts);

  if (dryRun) return;

  await prisma.$transaction([
    prisma.payment.deleteMany({ where: { officeId } }),
    prisma.installment.deleteMany({ where: { officeId } }),
    prisma.contract.deleteMany({ where: { officeId } }),
  ]);

  await pingAppRevalidate();
  console.log("Lancamentos financeiros removidos.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());