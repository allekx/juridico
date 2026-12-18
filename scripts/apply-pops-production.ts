/**
 * Aplica schema POP no banco apontado por DATABASE_URL e importa catalogo.
 *
 * 1) Crie .env.local na raiz com DATABASE_URL (Supabase ou vercel env pull)
 * 2) npm run db:setup-pops
 */

import { spawnSync } from "node:child_process";
import { assertDatabaseEnv } from "./load-env";
import { resolveMigrationDatabaseUrl } from "./db-url-for-migrations";

assertDatabaseEnv();

const root = process.cwd();
const migrationDatabaseUrl = resolveMigrationDatabaseUrl();

function run(cmd: string, args: string[]) {
  console.log(`\n> ${cmd} ${args.join(" ")}\n`);
  const result = spawnSync(cmd, args, {
    cwd: root,
    stdio: "inherit",
    shell: true,
    env: {
      ...process.env,
      DATABASE_URL: migrationDatabaseUrl,
      // schema.prisma usa directUrl; placeholder [SENSITIVE] quebra o Prisma (P1013)
      DIRECT_URL: migrationDatabaseUrl,
    },
  });
  if (result.status !== 0) {
    process.exit(result.status ?? 1);
  }
}

console.log("Aplicando schema Prisma (inclui tabelas pop_*)...");
run("npx", [
  "prisma",
  "db",
  "push",
  "--accept-data-loss",
  "--skip-generate",
]);

console.log("Importando catalogo de POPs...");
run("npm", ["run", "db:seed:pops"]);

console.log("\nConcluido. Teste /dashboard/pops no site.\n");