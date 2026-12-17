import { redirect } from "next/navigation";
import { withPermission } from "@/lib/auth/guards";
import { hasPermission } from "@/lib/auth/permissions";

export default async function AdminPage() {
  const user = await withPermission("admin:read");

  if (hasPermission(user.role, "admin:write")) {
    redirect("/dashboard/admin/usuarios");
  }

  redirect("/dashboard/admin/auditoria");
}