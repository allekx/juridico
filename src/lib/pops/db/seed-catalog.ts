import { buildBuiltinPopFlow } from "@/constants/pops/content/registry";
import { POP_CATEGORIES } from "@/constants/pops/procedures";
import { importFlowToPopVersion } from "@/lib/pops/db/import-flow";
import { prisma, withDbRetry } from "@/lib/prisma/client";
import type { PopAreaSlug } from "@/types/pops";

const ensureCatalogLocks = new Map<string, Promise<void>>();

const EXPECTED_POP_COUNT = POP_CATEGORIES.reduce(
  (n, c) => n + c.procedures.length,
  0
);

export async function officeHasPopCatalog(officeId: string): Promise<boolean> {
  const count = await withDbRetry(() =>
    prisma.pop.count({ where: { officeId } })
  );
  return count >= EXPECTED_POP_COUNT;
}

/**
 * Importa o catalogo builtin (50 POPs) para o escritorio, se ainda nao existir.
 * Uma transacao por procedimento (evita timeout no pooler Supabase).
 */
export async function ensureOfficePopCatalog(officeId: string): Promise<void> {
  const inFlight = ensureCatalogLocks.get(officeId);
  if (inFlight) {
    await inFlight;
    return;
  }

  const task = (async () => {
    if (await officeHasPopCatalog(officeId)) return;

    let areaOrder = 0;
    for (const cat of POP_CATEGORIES) {
      const areaSlug = cat.slug as PopAreaSlug;

      const area = await prisma.popArea.upsert({
        where: { officeId_slug: { officeId, slug: areaSlug } },
        create: {
          officeId,
          slug: areaSlug,
          name: cat.title,
          description: cat.description,
          active: true,
          sortOrder: areaOrder++,
        },
        update: {
          name: cat.title,
          description: cat.description,
          active: true,
        },
      });

      let category = await prisma.popCategory.findFirst({
        where: { officeId, areaId: area.id, name: cat.shortTitle ?? cat.title },
      });
      if (!category) {
        category = await prisma.popCategory.create({
          data: {
            officeId,
            areaId: area.id,
            name: cat.shortTitle ?? cat.title,
            description: cat.description,
            active: true,
            sortOrder: 0,
          },
        });
      }

      for (const proc of cat.procedures) {
        const existing = await prisma.pop.findFirst({
          where: { officeId, slug: proc.slug },
          select: { id: true },
        });
        if (existing) continue;

        const flow = buildBuiltinPopFlow(areaSlug, proc.slug);

        await withDbRetry(() =>
          prisma.$transaction(
            async (tx) => {
              const pop = await tx.pop.create({
                data: {
                  officeId,
                  categoryId: category!.id,
                  slug: proc.slug,
                  title: proc.title,
                  description: proc.description,
                  active: true,
                },
              });

              const version = await tx.popVersion.create({
                data: {
                  popId: pop.id,
                  version: flow.meta.version ?? "1.0.0",
                  reviewStatus:
                    flow.meta.reviewStatus === "APPROVED"
                      ? "PUBLISHED"
                      : flow.meta.reviewStatus === "IN_REVIEW"
                        ? "IN_REVIEW"
                        : "NEEDS_VALIDATION",
                },
              });

              await importFlowToPopVersion(tx, version.id, flow);
            },
            { maxWait: 30_000, timeout: 120_000 }
          )
        );
      }
    }
  })().finally(() => {
    ensureCatalogLocks.delete(officeId);
  });

  ensureCatalogLocks.set(officeId, task);
  await task;
}