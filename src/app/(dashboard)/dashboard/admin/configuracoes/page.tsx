import type { Metadata } from "next";
import { withPermission } from "@/lib/auth/guards";
import { PageHeader } from "@/components/ui/typography";

export const metadata: Metadata = {
  title: "Configura\u00e7\u00f5es | Administra\u00e7\u00e3o",
};

export default async function AdminConfiguracoesPage() {
  await withPermission("admin:read");

  return (
    <div className="space-y-6">
      <PageHeader title="Configura\u00e7\u00f5es" />
      <p className="text-sm text-muted-foreground">Em desenvolvimento.</p>
    </div>
  );
}