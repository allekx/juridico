/**
 * Corrige o escritorio de producao para Gurgel Advogados (slug gurgel-advogados).
 * Uso: npm run db:fix-office-gurgel
 */

import { assertDatabaseEnv } from "./load-env";
import { resolveMigrationDatabaseUrl } from "./db-url-for-migrations";

assertDatabaseEnv();
process.env.DATABASE_URL = resolveMigrationDatabaseUrl();
process.env.DIRECT_URL = process.env.DATABASE_URL;

const GURGEL = {
  name: "Gurgel Advogados",
  slug: "gurgel-advogados",
  email: "contato@gurgeladvogados.com",
  phone: "(92) 98454-0588",
  address:
    "R. Cassio Dantas, 12 - Petropolis, Manaus/AM, 69067-369, Brasil",
  city: "Manaus",
  state: "AM",
  zipCode: "69067-369",
} as const;

async function main() {
  const { PrismaClient } = await import("@prisma/client");
  const prisma = new PrismaClient();

  try {
    const existingGurgel = await prisma.office.findUnique({
      where: { slug: GURGEL.slug },
    });
    if (existingGurgel) {
      await prisma.office.update({
        where: { id: existingGurgel.id },
        data: { ...GURGEL },
      });
      console.log("Escritorio ja existia com slug gurgel-advogados; dados atualizados.");
      return;
    }

    const offices = await prisma.office.findMany({
      select: { id: true, slug: true, name: true },
      orderBy: { createdAt: "asc" },
    });

    if (offices.length === 0) {
      await prisma.office.create({ data: { ...GURGEL } });
      console.log("Escritorio Gurgel Advogados criado.");
      return;
    }

    const primary = offices[0];
    await prisma.office.update({
      where: { id: primary.id },
      data: { ...GURGEL },
    });

    console.log(
      `Escritorio renomeado: "${primary.name}" (${primary.slug}) -> ${GURGEL.name} (${GURGEL.slug})`
    );

    if (offices.length > 1) {
      console.warn(
        "Atencao: existem outros escritorios no banco. Apenas o mais antigo foi atualizado."
      );
    }
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});