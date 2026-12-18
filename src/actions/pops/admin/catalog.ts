"use server";

import { revalidatePath } from "next/cache";
import { withPermission } from "@/lib/auth/guards";
import { prisma } from "@/lib/prisma/client";
import { ensureOfficePopCatalog } from "@/lib/pops/db/seed-catalog";
import { auditPopCreate } from "@/lib/pops/audit";

async function requirePopAdmin() {
  return withPermission("pops:edit_content");
}

export async function createPopAreaAction(formData: FormData) {
  const user = await requirePopAdmin();
  const slug = String(formData.get("slug") ?? "").trim().toLowerCase();
  const name = String(formData.get("name") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  if (!slug || !name) return;

  const max = await prisma.popArea.aggregate({
    where: { officeId: user.officeId },
    _max: { sortOrder: true },
  });

  await prisma.popArea.create({
    data: {
      officeId: user.officeId,
      slug,
      name,
      description: description || null,
      sortOrder: (max._max.sortOrder ?? 0) + 1,
    },
  });

  revalidatePath("/dashboard/pops/admin");
}

export async function createPopCategoryAction(formData: FormData) {
  const user = await requirePopAdmin();
  const areaId = String(formData.get("areaId") ?? "");
  const name = String(formData.get("name") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();

  const area = await prisma.popArea.findFirst({
    where: { id: areaId, officeId: user.officeId },
  });
  if (!area) return;

  await prisma.popCategory.create({
    data: {
      officeId: user.officeId,
      areaId: area.id,
      name,
      description: description || null,
    },
  });

  revalidatePath("/dashboard/pops/admin");
}

export async function createPopProcedureAction(formData: FormData) {
  const user = await requirePopAdmin();
  const categoryId = String(formData.get("categoryId") ?? "");
  const slug = String(formData.get("slug") ?? "").trim().toLowerCase();
  const title = String(formData.get("title") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();

  const category = await prisma.popCategory.findFirst({
    where: { id: categoryId, officeId: user.officeId },
  });
  if (!category) return;

  if (!slug || !title) return;

  const pop = await prisma.pop.create({
    data: {
      officeId: user.officeId,
      categoryId: category.id,
      slug,
      title,
      description: description || null,
    },
  });

  await prisma.popVersion.create({
    data: {
      popId: pop.id,
      version: "1.0.0",
      reviewStatus: "DRAFT",
      createdById: user.id,
    },
  });

  void auditPopCreate(user, "Procedimento POP cadastrado", {
    popId: pop.id,
    procedureSlug: slug,
  });

  revalidatePath("/dashboard/pops/admin/procedures");
}

export async function ensureCatalogAction() {
  const user = await requirePopAdmin();
  await ensureOfficePopCatalog(user.officeId);
  revalidatePath("/dashboard/pops");
  return { ok: true };
}