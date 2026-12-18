import { prisma } from "@/lib/prisma/client";
import { ensureOfficePopCatalog } from "@/lib/pops/db/seed-catalog";
import type { PopAreaSlug, PopProcedureDefinition } from "@/types/pops";

export type PopProcedureListItem = PopProcedureDefinition & { id: string };

export async function listPopAreasForOffice(officeId: string) {
  await ensureOfficePopCatalog(officeId);
  return prisma.popArea.findMany({
    where: { officeId, active: true },
    orderBy: { sortOrder: "asc" },
  });
}

export async function getPopAreaBySlug(officeId: string, areaSlug: PopAreaSlug) {
  await ensureOfficePopCatalog(officeId);
  return prisma.popArea.findFirst({
    where: { officeId, slug: areaSlug, active: true },
  });
}

export async function listProceduresForArea(
  officeId: string,
  areaSlug: PopAreaSlug
): Promise<PopProcedureListItem[]> {
  await ensureOfficePopCatalog(officeId);

  const pops = await prisma.pop.findMany({
    where: {
      officeId,
      active: true,
      archivedAt: null,
      category: { area: { slug: areaSlug, officeId } },
    },
    orderBy: { title: "asc" },
    include: {
      versions: {
        where: { reviewStatus: { not: "ARCHIVED" } },
        orderBy: { createdAt: "desc" },
        take: 1,
        include: { _count: { select: { steps: true } } },
      },
    },
  });

  return pops.map((p) => ({
    id: p.id,
    slug: p.slug,
    title: p.title,
    description: p.description ?? "",
    stepCount: p.versions[0]?._count.steps ?? 5,
    estimatedMinutes: 45,
  }));
}

export async function countProceduresByAreaFromDb(
  officeId: string,
  areaSlug: PopAreaSlug
): Promise<number> {
  await ensureOfficePopCatalog(officeId);
  return prisma.pop.count({
    where: {
      officeId,
      active: true,
      category: { area: { slug: areaSlug } },
    },
  });
}