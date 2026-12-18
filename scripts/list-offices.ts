import { assertDatabaseEnv } from "./load-env";
import { resolveMigrationDatabaseUrl } from "./db-url-for-migrations";

assertDatabaseEnv();
process.env.DATABASE_URL = resolveMigrationDatabaseUrl();
process.env.DIRECT_URL = process.env.DATABASE_URL;

async function main() {
  const { PrismaClient } = await import("@prisma/client");
  const prisma = new PrismaClient();
  const rows = await prisma.office.findMany({
    select: { slug: true, name: true },
    orderBy: { createdAt: "asc" },
  });
  console.log(rows);
  await prisma.$disconnect();
}

main();