import { PRACTICE_AREA_SLUGS } from "@/constants/practice-areas";
import { POP_CATEGORIES } from "@/constants/pops/procedures";
import type { PopAreaSlug, PopCategoryDefinition, PopProcedureDefinition } from "@/types/pops";

export function isPopAreaSlug(value: string): value is PopAreaSlug {
  return (PRACTICE_AREA_SLUGS as readonly string[]).includes(value);
}

export function getPopCategory(areaSlug: PopAreaSlug): PopCategoryDefinition | undefined {
  return POP_CATEGORIES.find((c) => c.slug === areaSlug);
}

export function getPopProcedure(
  areaSlug: PopAreaSlug,
  procedureSlug: string
): PopProcedureDefinition | undefined {
  const category = getPopCategory(areaSlug);
  return category?.procedures.find((p) => p.slug === procedureSlug);
}

export function listPopCategories(): PopCategoryDefinition[] {
  return POP_CATEGORIES;
}

export function countProceduresByArea(areaSlug: PopAreaSlug): number {
  return getPopCategory(areaSlug)?.procedures.length ?? 0;
}