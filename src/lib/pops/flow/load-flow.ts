import { buildBuiltinPopFlow } from "@/constants/pops/content/registry";
import { findPopByAreaAndSlug } from "@/lib/pops/db/pop-resolve";
import { ensureOfficePopCatalog } from "@/lib/pops/db/seed-catalog";
import { getStartablePopVersion } from "@/lib/pops/db/pop-resolve";
import { loadPopFlowFromVersionId } from "@/lib/pops/db/version-flow";
import type { PopAreaSlug } from "@/types/pops";
import type { PopFlowDefinition } from "@/types/pop-flow";

export async function loadPopFlowForOffice(
  officeId: string,
  areaSlug: PopAreaSlug,
  procedureSlug: string
): Promise<PopFlowDefinition> {
  await ensureOfficePopCatalog(officeId);

  const pop = await findPopByAreaAndSlug(officeId, areaSlug, procedureSlug);
  if (pop) {
    const version = await getStartablePopVersion(pop.id);
    if (version) {
      const flow = await loadPopFlowFromVersionId(version.id);
      if (flow) return flow;
    }
  }

  return buildBuiltinPopFlow(areaSlug, procedureSlug);
}

export async function loadPopFlowForAttendance(
  popVersionId: string
): Promise<PopFlowDefinition | null> {
  return loadPopFlowFromVersionId(popVersionId);
}