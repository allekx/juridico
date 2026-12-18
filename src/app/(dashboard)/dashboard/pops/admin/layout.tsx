import Link from "next/link";
import { withPermission } from "@/lib/auth/guards";
import { PageHeader } from "@/components/ui/typography";
import { Button } from "@/components/ui/button";

export default async function PopsAdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await withPermission("pops:edit_content");

  return (
    <div className="space-y-6">
      <PageHeader
        title="Administracao de POPs"
        description="Cadastro de areas, procedimentos, etapas e publicacao de versoes."
      >
        <Button variant="outline" size="sm" asChild>
          <Link href="/dashboard/pops">Voltar a Central</Link>
        </Button>
      </PageHeader>
      <nav className="flex flex-wrap gap-2 print:hidden">
        <Button variant="ghost" size="sm" asChild>
          <Link href="/dashboard/pops/admin">Visao geral</Link>
        </Button>
        <Button variant="ghost" size="sm" asChild>
          <Link href="/dashboard/pops/admin/areas">Areas</Link>
        </Button>
        <Button variant="ghost" size="sm" asChild>
          <Link href="/dashboard/pops/admin/procedures">Procedimentos</Link>
        </Button>
      </nav>
      {children}
    </div>
  );
}