import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { withPermission } from "@/lib/auth/guards";
import { getPopCategory } from "@/lib/pops/catalog";
import { getPopSessionBundle } from "@/lib/pops/session-queries";
import { PopSessionReport } from "@/components/modules/pops/session/pop-session-report";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/ui/typography";
import { POP_ATTENDANCE_STATUS_LABELS } from "@/constants/pops/attendance-status";
import type { PopAreaSlug } from "@/types/pops";
import type { PopChecklistItemView } from "@/components/modules/pops/session/pop-checklist-panel";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "Relatorio POP",
};

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function PopRelatorioPage({ params }: PageProps) {
  const user = await withPermission("pops:read");
  const { id } = await params;

  const bundle = await getPopSessionBundle(id, user.officeId);
  if (!bundle) notFound();

  const areaSlug = bundle.session.practiceAreaSlug as PopAreaSlug;
  const category = getPopCategory(areaSlug);
  const procedureTitle = bundle.popMeta.procedureTitle;

  const tierByCatalog = new Map(
    (bundle.flow.checklistTemplates ?? []).map((t) => [t.catalogKey, t.tier])
  );

  const checklistItems: PopChecklistItemView[] = bundle.checklistItems.map(
    (item) => ({
      id: item.id,
      label: item.label,
      description: item.description,
      status: item.status,
      notes: item.notes,
      isCustom: item.isCustom,
      tier: item.catalogKey ? tierByCatalog.get(item.catalogKey) ?? null : null,
    })
  );

  const client = bundle.session.client;

  return (
    <div className="space-y-6">
      <Button variant="ghost" size="sm" asChild className="print:hidden">
        <Link
          href={
            client
              ? `/dashboard/documentos/${client.id}?tab=pops`
              : `/dashboard/pops/${areaSlug}`
          }
        >
          <ArrowLeft className="h-4 w-4" />
          Voltar
        </Link>
      </Button>

      <PageHeader title="Relatorio do atendimento" description={procedureTitle}>
        <div className="flex flex-wrap items-center gap-2 print:hidden">
          <Badge variant="outline">
            {POP_ATTENDANCE_STATUS_LABELS[bundle.session.status]}
          </Badge>
          <Button variant="outline" size="sm" asChild>
            <Link href={`/dashboard/pops/sessao/${id}`}>
              {bundle.session.status === "IN_PROGRESS"
                ? "Continuar atendimento"
                : "Ver sessao"}
            </Link>
          </Button>
        </div>
      </PageHeader>

      <PopSessionReport
        procedureTitle={procedureTitle}
        areaTitle={category?.title ?? areaSlug}
        client={client}
        completedAt={bundle.session.completedAt ?? bundle.session.startedAt}
        authorName={bundle.session.createdBy.name}
        flow={bundle.flow}
        answers={bundle.answers}
        checklist={checklistItems}
        versionLabel={bundle.popMeta.versionLabel}
        attendanceStatus={bundle.session.status}
      />
    </div>
  );
}