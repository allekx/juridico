import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { withAuth } from "@/lib/auth/guards";
import { hasPermission } from "@/lib/auth/permissions";
import { getDashboardData } from "@/lib/dashboard/queries";
import { PageHeader } from "@/components/ui/typography";
import { Button } from "@/components/ui/button";
import { DashboardKpisGrid } from "@/components/modules/dashboard/dashboard-kpis";
import { DashboardCharts } from "@/components/modules/dashboard/dashboard-charts";
import { DashboardPageSkeleton } from "@/components/modules/dashboard/dashboard-page-skeleton";

export const metadata: Metadata = {
  title: "Dashboard",
};

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return "Bom dia";
  if (hour < 18) return "Boa tarde";
  return "Boa noite";
}

async function DashboardPageContent() {
  const user = await withAuth();
  const showRevenue = hasPermission(user.role, "financeiro:read");
  const showUserAdmin = hasPermission(user.role, "admin:write");
  const { kpis, charts } = await getDashboardData(user.officeId);

  return (
    <div className="space-y-8">
      <PageHeader
        title={`${getGreeting()}, ${user.name.split(" ")[0]}`}
        description="Indicadores e tendências do escritório em tempo real."
      >
        <div className="flex flex-wrap gap-2">
          {showUserAdmin ? (
            <Button asChild size="sm" variant="outline">
              <Link href="/dashboard/admin/usuarios">Usuários do sistema</Link>
            </Button>
          ) : null}
          <Button asChild size="sm">
            <Link href="/dashboard/crm">
              Abrir CRM
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </PageHeader>

      <DashboardKpisGrid kpis={kpis} showRevenue={showRevenue} />
      <DashboardCharts charts={charts} showRevenue={showRevenue} />
    </div>
  );
}

export default function DashboardPage() {
  return (
    <Suspense fallback={<DashboardPageSkeleton />}>
      <DashboardPageContent />
    </Suspense>
  );
}
