/**
 * Prisma db push / migrate exigem conexao direta (nao pooler transacional :6543).
 */

function stripQuotes(value: string): string {
  let v = value.trim();
  while (
    (v.startsWith('"') && v.endsWith('"')) ||
    (v.startsWith("'") && v.endsWith("'"))
  ) {
    v = v.slice(1, -1).trim();
  }
  return v;
}

export function resolveMigrationDatabaseUrl(): string {
  const direct = process.env.DIRECT_URL
    ? stripQuotes(process.env.DIRECT_URL)
    : "";
  const pooled = process.env.DATABASE_URL
    ? stripQuotes(process.env.DATABASE_URL)
    : "";

  let url =
    direct && !direct.includes("[SENSITIVE]") ? direct : pooled;

  if (!url || url.includes("[SENSITIVE]")) {
    throw new Error("DATABASE_URL/DIRECT_URL ausente ou placeholder [SENSITIVE]");
  }

  if (!/^postgres(ql)?:\/\//i.test(url)) {
    throw new Error(
      "URL do banco deve comecar com postgresql:// ou postgres://"
    );
  }

  // Supabase pooler transacional (6543 + pgbouncer) quebra db push
  if (url.includes(":6543") || url.includes("pgbouncer=true")) {
    url = url.replace(":6543/", ":5432/");
    url = url.replace(/[?&]pgbouncer=true/gi, "");
    url = url.replace(/[?&]connection_limit=\d+/gi, "");
    url = url.replace(/\?&/, "?").replace(/\?$/, "");
  }

  return url;
}