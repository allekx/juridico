import { popFavoriteKey } from "@/lib/pops/queries";
import type { PopAreaSlug, PopProcedureDefinition } from "@/types/pops";

export function filterAndSortPopProcedures(
  procedures: PopProcedureDefinition[],
  options: {
    areaSlug: PopAreaSlug;
    query?: string;
    onlyFavorites?: boolean;
    favoriteKeys: Set<string>;
    sort?: string;
  }
): PopProcedureDefinition[] {
  let list = [...procedures];
  const q = options.query?.trim().toLowerCase();

  if (q) {
    list = list.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
    );
  }

  if (options.onlyFavorites) {
    list = list.filter((p) =>
      options.favoriteKeys.has(popFavoriteKey(options.areaSlug, p.slug))
    );
  }

  const sort = options.sort ?? "nome";

  list.sort((a, b) => {
    if (sort === "etapas") {
      return b.stepCount - a.stepCount;
    }
    if (sort === "tempo") {
      const ta = a.estimatedMinutes ?? Number.MAX_SAFE_INTEGER;
      const tb = b.estimatedMinutes ?? Number.MAX_SAFE_INTEGER;
      return ta - tb;
    }
    return a.title.localeCompare(b.title, "pt-BR");
  });

  return list;
}