import type { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma/client";

function buildProtocolPrefix(year = new Date().getFullYear()) {
  return `GA-${year}-`;
}

function parseSequence(caseNumber: string, prefix: string): number | null {
  if (!caseNumber.startsWith(prefix)) return null;
  const n = parseInt(caseNumber.slice(prefix.length), 10);
  return Number.isNaN(n) ? null : n;
}

export async function nextCaseProtocol(
  tx: Prisma.TransactionClient,
  officeId: string
): Promise<string> {
  const prefix = buildProtocolPrefix();
  const latest = await tx.case.findFirst({
    where: {
      officeId,
      caseNumber: { startsWith: prefix },
    },
    orderBy: { caseNumber: "desc" },
    select: { caseNumber: true },
  });

  const seq =
    (latest?.caseNumber ? parseSequence(latest.caseNumber, prefix) : null) ?? 0;

  return `${prefix}${String(seq + 1).padStart(5, "0")}`;
}

export async function ensureCaseProtocol(caseId: string): Promise<string> {
  const current = await prisma.case.findFirst({
    where: { id: caseId, deletedAt: null },
    select: { caseNumber: true, officeId: true },
  });

  if (!current) {
    throw new Error("Caso n\u00e3o encontrado");
  }

  if (current.caseNumber?.trim()) {
    return current.caseNumber.trim();
  }

  return prisma.$transaction(async (tx) => {
    const locked = await tx.case.findFirst({
      where: { id: caseId, deletedAt: null },
      select: { caseNumber: true, officeId: true },
    });

    if (!locked) {
      throw new Error("Caso n\u00e3o encontrado");
    }

    if (locked.caseNumber?.trim()) {
      return locked.caseNumber.trim();
    }

    const protocol = await nextCaseProtocol(tx, locked.officeId);
    await tx.case.update({
      where: { id: caseId },
      data: { caseNumber: protocol },
    });

    return protocol;
  });
}