"use server";

import { redirect } from "next/navigation";

/** Legado (Prompt 4): substituido por /dashboard/pops/admin */
export async function savePopProcedureContentAction() {
  redirect("/dashboard/pops/admin");
}

export async function resetPopProcedureContentAction() {
  redirect("/dashboard/pops/admin");
}

export async function getPopProcedureContentForEdit() {
  return null;
}