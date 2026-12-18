import type { Metadata } from "next";
import Link from "next/link";
import { withPermission } from "@/lib/auth/guards";
import { hasPermission } from "@/lib/auth/permissions";
import { getFinancialConfigPageData } from "@/lib/admin/financial-config-queries";
import { FinancialConfigPanel } from "@/components/modules/admin/financial-config-panel";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Financeiro | Configuracoes",
};

export default async function AdminFinancialConfigPage() {
  const user = await withPermission("admin:read");
  const canWrite = hasPermission(user.role, "admin:write");
  const data = await getFinancialConfigPageData(user.officeId);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground">
          Defina parametros e valores padrao antes de usar o modulo Financeiro no dia a dia.
        </p>
        <Button variant="outline" size="sm" asChild>
          <Link href="/dashboard/financeiro">Ir ao Financeiro</Link>
        </Button>
      </div>

      <FinancialConfigPanel data={data} canWrite={canWrite} />
    </div>
  );
}