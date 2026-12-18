import { prisma } from "@/lib/prisma/client";
import { POP_HUB_CATEGORY_ORDER } from "@/constants/pops/category-theme";
import { getPopCategory, listPopCategories } from "@/lib/pops/catalog";
import {
  countProceduresByAreaFromDb,
  listPopAreasForOffice,
} from "@/lib/pops/db/catalog-queries";
import type { PopAreaSlug } from "@/types/pops";

export async function getPopInProgressCountsByArea(
  officeId: string
): Promise<Record<PopAreaSlug, number>> {
  const byVersion = await prisma.popAttendance.findMany({
    where: { officeId, status: "IN_PROGRESS" },
    select: {
      popVersion: {
        select: {
          pop: {
            select: {
              category: { select: { area: { select: { slug: true } } } },
            },
          },
        },
      },
    },
  });

  const counts: Record<PopAreaSlug, number> = {
    previdenciario: 0,
    criminal: 0,
    familia: 0,
    trabalhista: 0,
  };

  for (const row of byVersion) {
    const slug = row.popVersion.pop.category.area.slug as PopAreaSlug;
    if (slug in counts) {
      counts[slug] += 1;
    }
  }

  return counts;
}

export async function getPopHubStats(officeId: string) {
  await listPopAreasForOffice(officeId);
  const inProgress = await getPopInProgressCountsByArea(officeId);

  return Promise.all(
    POP_HUB_CATEGORY_ORDER.map(async (slug) => {
      const category = getPopCategory(slug) ?? listPopCategories().find((c) => c.slug === slug)!;
      const procedureCount = await countProceduresByAreaFromDb(officeId, slug);
      return {
        slug,
        title: category.title,
        shortTitle: category.shortTitle,
        description: category.description,
        procedureCount,
        inProgressCount: inProgress[slug],
      };
    })
  );
}

export async function getUserPopFavoriteKeys(
  officeId: string,
  userId: string
): Promise<Set<string>> {
  const rows = await prisma.popProcedureFavorite.findMany({
    where: { officeId, userId },
    select: {
      pop: {
        select: {
          slug: true,
          category: { select: { area: { select: { slug: true } } } },
        },
      },
    },
  });

  return new Set(
    rows.map(
      (r) => `${r.pop.category.area.slug}:${r.pop.slug}`
    )
  );
}

export function popFavoriteKey(areaSlug: string, procedureSlug: string): string {
  return `${areaSlug}:${procedureSlug}`;
}