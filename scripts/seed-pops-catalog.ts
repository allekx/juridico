/**
 * Importa o catalogo builtin de POPs para o primeiro escritorio ativo.
 * Uso: npm run db:seed:pops
 */

import { assertDatabaseEnv } from "./load-env";
import { resolveMigrationDatabaseUrl } from "./db-url-for-migrations";

assertDatabaseEnv();
process.env.DATABASE_URL = resolveMigrationDatabaseUrl();
process.env.DIRECT_URL = process.env.DATABASE_URL;

async function main() {
  const { PrismaClient } = await import("@prisma/client");
  const { ensureOfficePopCatalog } = await import(
    "../src/lib/pops/db/seed-catalog"
  );

  const prisma = new PrismaClient();

  try {
    const slug =
      process.env.DEFAULT_OFFICE_SLUG &&
      !process.env.DEFAULT_OFFICE_SLUG.includes("[SENSITIVE]")
        ? process.env.DEFAULT_OFFICE_SLUG
        : "gurgel-advogados";

    let office = await prisma.office.findFirst({
      where: { slug },
      select: { id: true, name: true, slug: true },
    });
    if (!office) {
      office = await prisma.office.findFirst({
        orderBy: { createdAt: "asc" },
        select: { id: true, name: true, slug: true },
      });
    }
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
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});