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

function isUsableDbUrl(value: string | undefined): boolean {
  if (!value || value.includes("[SENSITIVE]")) return false;
  return (
    value.startsWith("postgresql://") ||
    value.startsWith("postgres://")
  );
}

export function assertDatabaseEnv(): void {
  const normalize = (v: string) => {
    let s = v.trim();
    while (
      (s.startsWith('"') && s.endsWith('"')) ||
      (s.startsWith("'") && s.endsWith("'"))
    ) {
      s = s.slice(1, -1).trim();
    }
    return s;
  };

  if (process.env.DATABASE_URL) {
    process.env.DATABASE_URL = normalize(process.env.DATABASE_URL);
  }
  if (process.env.DIRECT_URL) {
    process.env.DIRECT_URL = normalize(process.env.DIRECT_URL);
  }

  if (process.env.DIRECT_URL?.includes("[SENSITIVE]")) {
    delete process.env.DIRECT_URL;
  }

  if (isUsableDbUrl(process.env.DATABASE_URL)) {
    if (!isUsableDbUrl(process.env.DIRECT_URL)) {
      process.env.DIRECT_URL = process.env.DATABASE_URL;
    }
    return;
  }
  if (isUsableDbUrl(process.env.DIRECT_URL)) {
    process.env.DATABASE_URL = process.env.DIRECT_URL;
    return;
  }

  console.error("\nDATABASE_URL invalida ou ausente.\n");
  console.error(
    "A Vercel nao envia segredos no `vercel env pull` (fica [SENSITIVE])."
  );
  console.error("Copie a URL manualmente:\n");
  console.error(
    "  Vercel -> projeto juridico -> Settings -> Environment Variables -> DATABASE_URL -> Reveal"
  );
  console.error("  ou Supabase -> Settings -> Database -> Connection string (URI)\n");
  console.error("Coloque em .env.local na raiz:");
  console.error('  DATABASE_URL="postgresql://..."');
  console.error("\nDepois rode: npm run db:setup-pops\n");
  process.exit(1);
}