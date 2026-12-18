/**
 * Adiciona enum AppointmentColor e coluna color em appointments (sem db push no pooler).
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

const CREATE_ENUM = `
DO $$ BEGIN
  CREATE TYPE "AppointmentColor" AS ENUM ('YELLOW', 'RED', 'BLUE', 'GREEN', 'PINK');
EXCEPTION
  WHEN duplicate_object THEN NULL;
END $$;
`;

const ADD_COLUMN = `
ALTER TABLE "appointments"
  ADD COLUMN IF NOT EXISTS "color" "AppointmentColor" NOT NULL DEFAULT 'BLUE';
`;

async function main() {
  await prisma.$executeRawUnsafe(CREATE_ENUM);
  await prisma.$executeRawUnsafe(ADD_COLUMN);
  console.log("Coluna appointments.color (AppointmentColor) aplicada.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());