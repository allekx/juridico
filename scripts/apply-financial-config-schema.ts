/**
 * Cria tabelas financial_settings e financial_catalog_items no banco apontado por DATABASE_URL.
 * Rode contra producao UMA vez apos deploy do modulo de configuracao financeira.
 *
 * PowerShell (URL de producao em .env.local ou variavel):
 *   npm run db:apply-financial-config
 */

import { execSync } from "node:child_process";

console.log("Criando tabelas de configuracao financeira...\n");

execSync("npx tsx scripts/ensure-financial-config-tables.ts", {
  stdio: "inherit",
  env: process.env,
});