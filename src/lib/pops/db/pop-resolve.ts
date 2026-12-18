import type { PopReviewStatus } from "@prisma/client";
import { prisma } from "@/lib/prisma/client";
import type { PopAreaSlug } from "@/types/pops";

export async function findPopByAreaAndSlug(
  officeId: string,
  areaSlug: PopAreaSlug,
  procedureSlug: string
) {
  return prisma.pop.findFirst({
    where: {
      officeId,
      slug: procedureSlug,
      active: true,
      category: { area: { slug: areaSlug, officeId, active: true } },
    },
    include: {
      category: { include: { area: true } },
    },
  });
}

const STARTABLE_STATUSES: PopReviewStatus[] = [
  "PUBLISHED",
  "NEEDS_VALIDATION",
  "IN_REVIEW",
  "DRAFT",
];

export async function getStartablePopVersion(popId: string) {
  const published = await prisma.popVersion.findFirst({
    where: { popId, reviewStatus: "PUBLISHED" },
    orderBy: { publishedAt: "desc" },
  });
  if (published) return published;

  return prisma.popVersion.findFirst({
    where: { popId, reviewStatus: { in: STARTABLE_STATUSES } },
    orderBy: { createdAt: "desc" },
  });
}