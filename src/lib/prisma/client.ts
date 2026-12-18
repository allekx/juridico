import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

function createPrismaClient() {
  return new PrismaClient({
    log:
      process.env.NODE_ENV === "development"
        ? ["error", "warn"]
        : ["error"],
  });
}

export const prisma = globalForPrisma.prisma ?? createPrismaClient();

// Em serverless (Vercel), reutilizar a mesma instancia por invocacao evita
// "Engine is not yet connected" e excesso de conexoes.
globalForPrisma.prisma = prisma;

function isRetryablePrismaError(message: string): boolean {
  return (
    message.includes("ConnectionReset") ||
    message.includes("connection") ||
    message.includes("ECONNRESET") ||
    message.includes("Can't reach database") ||
    message.includes("Engine is not yet connected")
  );
}

export async function withDbRetry<T>(
  operation: () => Promise<T>,
  retries = 2
): Promise<T> {
  try {
    return await operation();
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);

    if (!isRetryablePrismaError(message) || retries <= 0) {
      throw error;
    }

    try {
      await prisma.$connect();
    } catch {
      await prisma.$disconnect();
      await prisma.$connect();
    }

    return withDbRetry(operation, retries - 1);
  }
}