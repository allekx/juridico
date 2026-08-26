import { TriageWizardSkeleton } from "@/components/modules/triage/triage-wizard-skeleton";

export default function TriageLoading() {
  return (
    <>
      <section className="border-b border-border/40 bg-gradient-to-b from-primary/5 to-background py-12 md:py-16">
        <div className="ds-container text-center">
          <div className="mx-auto mb-3 h-3 w-40 animate-pulse rounded bg-muted" />
          <div className="mx-auto h-10 w-64 animate-pulse rounded bg-muted" />
          <div className="mx-auto mt-4 h-4 w-full max-w-2xl animate-pulse rounded bg-muted" />
        </div>
      </section>
      <section className="ds-section-sm">
        <div className="ds-container">
          <TriageWizardSkeleton />
        </div>
      </section>
    </>
  );
}
