"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { withPermission } from "@/lib/auth/guards";
import { isPopAreaSlug } from "@/lib/pops/catalog";
import { ensureOfficePopCatalog } from "@/lib/pops/db/seed-catalog";
import {
  findPopByAreaAndSlug,
  getStartablePopVersion,
} from "@/lib/pops/db/pop-resolve";
import { prisma } from "@/lib/prisma/client";
import { seedPopSessionChecklist } from "@/actions/pops/session";
import { auditPopCreate } from "@/lib/pops/audit";
import type { PopAreaSlug } from "@/types/pops";

export async function startPopSessionAction(
  areaSlug: string,
  procedureSlug: string
) {
  const user = await withPermission("pops:write");

  if (!isPopAreaSlug(areaSlug)) {
    return { error: "Area invalida." };
  }

  await ensureOfficePopCatalog(user.officeId);

  const pop = await findPopByAreaAndSlug(
    user.officeId,
    areaSlug as PopAreaSlug,
    procedureSlug
  );
  if (!pop) {
    return { error: "Procedimento nao encontrado." };
  }

  const version = await getStartablePopVersion(pop.id);
  if (!version) {
    return { error: "Nenhuma versao do procedimento disponivel." };
  }

  const session = await prisma.popAttendance.create({
    data: {
      officeId: user.officeId,
      popVersionId: version.id,
      userId: user.id,
      status: "IN_PROGRESS",
      currentStep: 0,
      currentStepId: "cliente",
    },
    select: { id: true },
  });

  await seedPopSessionChecklist(user.officeId, session.id, version.id);

  void auditPopCreate(user, "Atendimento POP iniciado", {
    attendanceId: session.id,
    popId: pop.id,
    popVersionId: version.id,
    areaSlug,
    procedureSlug,
    version: version.version,
  });

  revalidatePath("/dashboard/pops");
  revalidatePath(`/dashboard/pops/${areaSlug}`);

  redirect(`/dashboard/pops/sessao/${session.id}`);
}

export async function togglePopFavoriteAction(
  areaSlug: string,
  procedureSlug: string
): Promise<{ favorited: boolean; error?: string }> {
  const user = await withPermission("pops:read");

  if (!isPopAreaSlug(areaSlug)) {
    return { favorited: false, error: "Area invalida." };
  }

  await ensureOfficePopCatalog(user.officeId);

  const pop = await findPopByAreaAndSlug(
    user.officeId,
    areaSlug as PopAreaSlug,
    procedureSlug
  );
  if (!pop) {
    return { favorited: false, error: "Procedimento nao encontrado." };
  }

  const existing = await prisma.popProcedureFavorite.findUnique({
    where: {
      userId_popId: {
        userId: user.id,
        popId: pop.id,
      },
    },
  });

  if (existing) {
    await prisma.popProcedureFavorite.delete({ where: { id: existing.id } });
    revalidatePath(`/dashboard/pops/${areaSlug}`);
    return { favorited: false };
  }

  await prisma.popProcedureFavorite.create({
    data: {
      officeId: user.officeId,
      userId: user.id,
      popId: pop.id,
    },
  });

  revalidatePath(`/dashboard/pops/${areaSlug}`);
  return { favorited: true };
}