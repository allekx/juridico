import { Prisma } from "@prisma/client";

/** Banco de producao ainda sem migrate/db push das tabelas novas do schema. */
export function isPrismaSchemaDriftError(error: unknown): boolean {
  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    return error.code === "P2021" || error.code === "P2022";
  }

  const message = error instanceof Error ? error.message : String(error);
  return (
    /does not exist in the current database/i.test(message) ||
    /relation .* does not exist/i.test(message) ||
    /column .* does not exist/i.test(message)
  );
}