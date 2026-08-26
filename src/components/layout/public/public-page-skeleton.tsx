export function PublicPageSkeleton() {
  return (
    <div className="animate-pulse">
      <div className="border-b border-border/40 bg-muted/20 py-12 md:py-16">
        <div className="ds-container space-y-4 text-center">
          <div className="mx-auto h-3 w-32 rounded bg-muted" />
          <div className="mx-auto h-10 w-72 max-w-full rounded bg-muted" />
          <div className="mx-auto h-4 w-96 max-w-full rounded bg-muted" />
        </div>
      </div>
      <div className="ds-section-sm">
        <div className="ds-container space-y-4">
          <div className="h-64 rounded-lg bg-muted/60" />
          <div className="h-64 rounded-lg bg-muted/40" />
        </div>
      </div>
    </div>
  );
}
