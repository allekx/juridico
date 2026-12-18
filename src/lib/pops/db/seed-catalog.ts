import { buildBuiltinPopFlow } from "@/constants/pops/content/registry";
import { POP_CATEGORIES } from "@/constants/pops/procedures";
import { importFlowToPopVersion } from "@/lib/pops/db/import-flow";
import { prisma, withDbRetry } from "@/lib/prisma/client";
import type { PopAreaSlug } from "@/types/pops";

const ensureCatalogLocks = new Map<string, Promise<void>>();

export async function officeHasPopCatalog(officeId: string): Promise<boolean> {
  const count = await withDbRetry(() =>
    prisma.popArea.count({ where: { officeId } })
  );
  return count > 0;
}

/**
 * Importa o catalogo builtin (50 POPs) para o escritorio, se ainda nao existir.
 */
export async function ensureOfficePopCatalog(officeId: string): Promise<void> {
  const inFlight = ensureCatalogLocks.get(officeId);
  if (inFlight) {
    await inFlight;
    return;
  }

  const task = (async () => {
    if (await officeHasPopCatalog(officeId)) return;

    await withDbRetry(() =>
      prisma.$transaction(async (tx) => {
        let areaOrder = 0;
        for (const cat of POP_CATEGORIES) {
          const areaSlug = cat.slug as PopAreaSlug;
          const area = await tx.popArea.create({
            data: {
              officeId,
              slug: areaSlug,
              name: cat.title,
              description: cat.description,
              active: true,
              sortOrder: areaOrder++,
            },
          });

          const category = await tx.popCategory.create({
            data: {
              officeId,
              areaId: area.id,
              name: cat.shortTitle ?? cat.title,
              description: cat.description,
              active: true,
              sortOrder: 0,
            },
          });

          for (const proc of cat.procedures) {
            const pop = await tx.pop.create({
              data: {
                officeId,
                categoryId: category.id,
                slug: proc.slug,
                title: proc.title,
                description: proc.description,
                active: true,
              },
            });

            const flow = buildBuiltinPopFlow(areaSlug, proc.slug);
            const version = await tx.popVersion.create({
              data: {
                popId: pop.id,
                version: flow.meta.version ?? "1.0.0",
                reviewStatus: "NEEDS_VALIDATION",
              },
            });

            await importFlowToPopVersion(tx, version.id, flow);
          }
        }
      })
    );
  })().finally(() => {
    ensureCatalogLocks.delete(officeId);
  });

  ensureCatalogLocks.set(officeId, task);
  await task;
}