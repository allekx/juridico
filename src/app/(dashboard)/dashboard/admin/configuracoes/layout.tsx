import { withPermission } from "@/lib/auth/guards";
import { PageHeader } from "@/components/ui/typography";
import { AdminSettingsNav } from "@/components/modules/admin/admin-settings-nav";

export default async function AdminConfiguracoesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await withPermission("admin:read");

  return (
    <div className="space-y-6">
      <PageHeader
        title="Configuracoes"
        description="Parametros do escritorio por modulo."
      />
      <AdminSettingsNav />
      {children}
    </div>
  );
}