/**
 * Remove todas as notificacoes dos usuarios do escritorio (teste / go-live).
 *
 * PowerShell:
 *   $env:CONFIRM="CLEAR_NOTIFICATIONS"; npm run db:clear-notifications -- --dry-run
 *   $env:CONFIRM="CLEAR_NOTIFICATIONS"; npm run db:clear-notifications
 */

import { assertDatabaseEnv } from "./load-env";
import { PrismaClient } from "@prisma/client";
import { pingAppRevalidate } from "./ping-app-revalidate";

assertDatabaseEnv();
const prisma = new PrismaClient();

async function resolveOfficeId(): Promise<string> {
  const slug = process.env.DEFAULT_OFFICE_SLUG;
  if (slug && slug !== "[SENSITIVE]") {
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

  if (!dryRun && process.env.CONFIRM !== "CLEAR_NOTIFICATIONS") {
    console.error(
      "Confirme com: CONFIRM=CLEAR_NOTIFICATIONS npm run db:clear-notifications"
    );
    process.exit(1);
  }

  const officeId = await resolveOfficeId();

  const count = await prisma.notification.count({
    where: { user: { officeId } },
  });

  console.log(dryRun ? "\n[DRY RUN]\n" : "\nRemovendo notificacoes:\n");
  console.table({ notifications: count });

  if (dryRun) return;

  await prisma.notification.deleteMany({
    where: { user: { officeId } },
  });

  await pingAppRevalidate();
  console.log("Notificacoes removidas. O sino passa a mostrar apenas alertas novos.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());