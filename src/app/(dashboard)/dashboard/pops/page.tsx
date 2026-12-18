import type { Metadata } from "next";
import Link from "next/link";
import { withPermission } from "@/lib/auth/guards";
import { hasPermission } from "@/lib/auth/permissions";
import { getPopHubAnalytics } from "@/lib/pops/attendance-queries";
import { ensureOfficePopCatalog } from "@/lib/pops/db/seed-catalog";
import { getPopHubStats } from "@/lib/pops/queries";
import { PopHubAnalyticsPanel } from "@/components/modules/pops/pop-hub-analytics";
import { PopCategoryHubCard } from "@/components/modules/pops/pop-category-hub-card";
import { PageHeader } from "@/components/ui/typography";
import { Legal } from "@/components/ui/typography";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Central de POPs",
};

export default async function PopsHubPage() {
  const user = await withPermission("pops:read");
  await ensureOfficePopCatalog(user.officeId);
  const [categories, analytics] = await Promise.all([
    getPopHubStats(user.officeId),
    getPopHubAnalytics(user.officeId),
  ]);
  const canEditContent = hasPermission(user.role, "pops:edit_content");

  return (
    <div className="space-y-8">
      <PageHeader
        title="Central de POPs"
        description={
          "Roteiros inteligentes para organiza\u00e7\u00e3o e condu\u00e7\u00e3o de atendimentos jur\u00eddicos."
        }
      >
        {canEditContent ? (
          <Button variant="outline" size="sm" asChild>
            <Link href="/dashboard/pops/admin">Administracao de POPs</Link>
          </Button>
        ) : null}
      </PageHeader>

      <PopHubAnalyticsPanel analytics={analytics} />

      <div className="grid gap-5 sm:grid-cols-2">
        {categories.map((cat) => (
          <PopCategoryHubCard
            key={cat.slug}
            slug={cat.slug}
            title={cat.title}
            description={cat.description}
            procedureCount={cat.procedureCount}
            inProgressCount={cat.inProgressCount}
          />
        ))}
      </div>

      <Legal className="max-w-3xl text-muted-foreground">
        {
          "Os roteiros s\u00e3o modelos iniciais para padronizar o atendimento e devem ser validados e ampliados pela equipe jur\u00eddica conforme a pr\u00e1tica do escrit\u00f3rio."
        }
      </Legal>
    </div>
  );
}