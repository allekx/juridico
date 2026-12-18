/**
 * Cria tabelas financial_settings e financial_catalog_items no banco apontado por DATABASE_URL.
 * Rode contra producao UMA vez apos deploy do modulo de configuracao financeira.
 *
 * PowerShell (URL de producao em .env.local ou variavel):
 *   npm run db:apply-financial-config
 */

import { assertDatabaseEnv } from "./load-env";
import { execSync } from "node:child_process";

assertDatabaseEnv();

console.log("Aplicando schema Prisma (db push)...\n");

execSync("npx prisma db push --skip-generate", {
  stdio: "inherit",
  env: process.env,
});

console.log("\nTabelas de configuracao financeira prontas.");