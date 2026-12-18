/**
 * Importa o catalogo builtin de POPs para o primeiro escritorio ativo.
 * Uso: npm run db:seed:pops
 */

import { assertDatabaseEnv } from "./load-env";
import { PrismaClient } from "@prisma/client";
import { ensureOfficePopCatalog } from "../src/lib/pops/db/seed-catalog";

assertDatabaseEnv();
const prisma = new PrismaClient();

async function main() {
  const office = await prisma.office.findFirst({
    orderBy: { createdAt: "asc" },
    select: { id: true, name: true },
  });
  if (!office) {
    console.error("Nenhum escritorio encontrado. Rode o seed principal antes.");
    process.exit(1);
  }

  await ensureOfficePopCatalog(office.id);
  const counts = {
    areas: await prisma.popArea.count({ where: { officeId: office.id } }),
    pops: await prisma.pop.count({ where: { officeId: office.id } }),
  };

  console.log(`Catalogo POP importado para "${office.name}":`, counts);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());