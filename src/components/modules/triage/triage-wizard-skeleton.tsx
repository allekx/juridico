export function TriageWizardSkeleton() {
  return (
    <div className="mx-auto max-w-3xl animate-pulse space-y-6">
      <div className="h-2 rounded-full bg-muted" />
      <div className="rounded-lg border border-border/60 p-8 space-y-4">
        <div className="h-6 w-48 rounded bg-muted" />
        <div className="grid gap-3 sm:grid-cols-2">
          {Array.from({ length: 6 }).map((_, index) => (
            <div key={index} className="h-20 rounded-lg bg-muted/70" />
          ))}
        </div>
      </div>
    </div>
  );
}
