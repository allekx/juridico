import { buildFlowFromSeed } from "@/constants/pops/content/build-flow-from-seed";
import { getCriminalSeed } from "@/constants/pops/content/seeds/criminal";
import { getFamiliaSeed } from "@/constants/pops/content/seeds/familia";
import { getPrevidenciarioSeed } from "@/constants/pops/content/seeds/previdenciario";
import { getTrabalhistaSeed } from "@/constants/pops/content/seeds/trabalhista";
import { getPopProcedure } from "@/lib/pops/catalog";
import type { PopAreaSlug } from "@/types/pops";
import type { PopProcedureSeed } from "@/types/pop-content";
import type { PopFlowDefinition } from "@/types/pop-flow";

export function getBuiltinProcedureSeed(
  areaSlug: PopAreaSlug,
  procedureSlug: string
): PopProcedureSeed | null {
  const seedFns: Record<PopAreaSlug, (slug: string) => PopProcedureSeed | undefined> = {
    previdenciario: getPrevidenciarioSeed,
    criminal: getCriminalSeed,
    familia: getFamiliaSeed,
    trabalhista: getTrabalhistaSeed,
  };

  return seedFns[areaSlug]?.(procedureSlug) ?? null;
}

export function buildBuiltinPopFlow(
  areaSlug: PopAreaSlug,
  procedureSlug: string
): PopFlowDefinition {
  const procedure = getPopProcedure(areaSlug, procedureSlug);
  const title = procedure?.title ?? procedureSlug;
  const seed = getBuiltinProcedureSeed(areaSlug, procedureSlug);

  if (!seed) {
    throw new Error(`Seed nao encontrado: ${areaSlug}/${procedureSlug}`);
  }

  return buildFlowFromSeed(areaSlug, procedureSlug, title, seed);
}