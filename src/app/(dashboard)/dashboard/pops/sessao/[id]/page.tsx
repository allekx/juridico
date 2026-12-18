import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { withPermission } from "@/lib/auth/guards";
import { getPopCategory } from "@/lib/pops/catalog";
import { getPopSessionBundle } from "@/lib/pops/session-queries";
import { seedPopSessionChecklist } from "@/actions/pops/session";
import { PopSessionRunner } from "@/components/modules/pops/session/pop-session-runner";
import { PopSessionReport } from "@/components/modules/pops/session/pop-session-report";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/ui/typography";
import type { PopAreaSlug } from "@/types/pops";

export const metadata: Metadata = {
  title: "Atendimento POP",
};

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function PopSessionPage({ params }: PageProps) {
  const user = await withPermission("pops:read");
  const { id } = await params;

  let bundle = await getPopSessionBundle(id, user.officeId);
  if (!bundle) {
    notFound();
  }

  if (bundle.checklistItems.length === 0) {
    await seedPopSessionChecklist(
      user.officeId,
      id,
      bundle.popMeta.popVersionId
    );
    bundle = await getPopSessionBundle(id, user.officeId);
    if (!bundle) notFound();
  }

  const areaSlug = bundle.session.practiceAreaSlug as PopAreaSlug;
  const category = getPopCategory(areaSlug);
  const procedureTitle = bundle.popMeta.procedureTitle;

  const tierByCatalog = new Map(
    (bundle.flow.checklistTemplates ?? []).map((t) => [t.catalogKey, t.tier])
  );

  const checklistItems = bundle.checklistItems.map((item) => ({
    id: item.id,
    label: item.label,
    description: item.description,
    status: item.status,
    notes: item.notes,
    isCustom: item.isCustom,
    tier: item.catalogKey ? tierByCatalog.get(item.catalogKey) ?? null : null,
  }));

  const clientName =
    bundle.session.client?.name ?? bundle.answers.client_nome ?? null;

  return (
    <div className="space-y-6">
      <Button variant="ghost" size="sm" asChild className="print:hidden">
        <Link href={`/dashboard/pops/${areaSlug}`}>
          <ArrowLeft className="h-4 w-4" />
          Voltar aos roteiros
        </Link>
      </Button>

      {bundle.session.status === "COMPLETED" ? (
        <>
          <PageHeader title="Atendimento concluido" description={procedureTitle} />
          <PopSessionReport
            procedureTitle={procedureTitle}
            areaTitle={category?.title ?? areaSlug}
            client={bundle.session.client}
            completedAt={bundle.session.completedAt}
            authorName={bundle.session.createdBy.name}
            flow={bundle.flow}
            answers={bundle.answers}
            checklist={checklistItems}
            versionLabel={bundle.popMeta.versionLabel}
            attendanceStatus={bundle.session.status}
          />
        </>
      ) : (
        <>
          <PageHeader
            title={procedureTitle}
            description={category?.title ?? undefined}
          />
          <PopSessionRunner
            sessionId={bundle.session.id}
            procedureTitle={procedureTitle}
            flow={bundle.flow}
            initialStepIndex={bundle.session.currentStep}
            initialAnswers={bundle.answers}
            checklistItems={checklistItems}
            clientId={bundle.session.clientId}
            clientName={clientName}
          />
        </>
      )}
    </div>
  );
}