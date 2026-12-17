/**
 * Carrega .env antes de qualquer import do Prisma (imports ES são hoistados).
 */
import { config } from "dotenv";
import path from "path";

const root = process.cwd();
config({ path: path.join(root, ".env.local") });
config({ path: path.join(root, ".env") });

/** Scripts de manutenção usam sessão direta quando só DIRECT_URL está definida. */
if (!process.env.DATABASE_URL && process.env.DIRECT_URL) {
  process.env.DATABASE_URL = process.env.DIRECT_URL;
}

export function assertDatabaseEnv(): void {
  if (process.env.DATABASE_URL) return;

  console.error("\nDATABASE_URL não encontrada.\n");
  console.error("Crie .env.local na raiz do projeto (copie de .env.example) com:");
  console.error("  DATABASE_URL e DIRECT_URL — Supabase ? Settings ? Database ? Connect");
  console.error("Ou puxe da Vercel: vercel env pull .env.local\n");
  process.exit(1);
}