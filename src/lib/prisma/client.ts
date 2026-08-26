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

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}

export async function withDbRetry<T>(
  operation: () => Promise<T>,
  retries = 1
): Promise<T> {
  try {
    return await operation();
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    const isConnectionError =
      message.includes("ConnectionReset") ||
      message.includes("connection") ||
      message.includes("ECONNRESET") ||
      message.includes("Can't reach database");

    if (!isConnectionError || retries <= 0) {
      throw error;
    }

    await prisma.$disconnect();
    await prisma.$connect();
    return withDbRetry(operation, retries - 1);
  }
}
