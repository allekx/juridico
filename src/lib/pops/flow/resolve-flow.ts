import { buildBuiltinPopFlow } from "@/constants/pops/content/registry";
import { loadPopFlowForOffice } from "@/lib/pops/flow/load-flow";
import type { PopAreaSlug } from "@/types/pops";
import type { PopFlowDefinition } from "@/types/pop-flow";

export function resolvePopFlow(
  areaSlug: PopAreaSlug,
  procedureSlug: string
): PopFlowDefinition {
  return buildBuiltinPopFlow(areaSlug, procedureSlug);
}

export { loadPopFlowForOffice };