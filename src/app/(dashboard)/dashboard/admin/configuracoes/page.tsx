import type { Metadata } from "next";
import { withPermission } from "@/lib/auth/guards";
import { PageHeader } from "@/components/ui/typography";

export const metadata: Metadata = {
  title: "Configurações | Administração",
};

export default async function AdminConfiguracoesPage() {
  await withPermission("admin:read");

  return (
    <div className="space-y-6">
      <PageHeader title="Configurações" />
      <p className="text-sm text-muted-foreground">Em desenvolvimento.</p>
    </div>
  );
}