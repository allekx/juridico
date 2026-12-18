export function PageHeaderSkeleton({ withAction = false }: { withAction?: boolean }) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="space-y-2">
        <div className="h-8 w-48 rounded-md bg-muted" />
        <div className="h-4 w-72 max-w-full rounded-md bg-muted/80" />
      </div>
      {withAction ? <div className="h-9 w-32 rounded-md bg-muted" /> : null}
    </div>
  );
}

export function DocumentosListSkeleton() {
  return (
    <div className="animate-pulse space-y-6">
      <PageHeaderSkeleton />
      <div className="h-9 max-w-md rounded-md bg-muted" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="h-36 rounded-lg bg-muted/70" />
        ))}
      </div>
    </div>
  );
}

export function ClientFolderSkeleton() {
  return (
    <div className="animate-pulse space-y-6">
      <div className="h-8 w-28 rounded-md bg-muted" />
      <PageHeaderSkeleton withAction />
      <div className="flex flex-wrap gap-3">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-4 w-24 rounded bg-muted/70" />
        ))}
      </div>
      <div className="flex gap-2 border-b border-border/40 pb-2">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="h-9 w-28 rounded-md bg-muted" />
        ))}
      </div>
      <div className="space-y-3 pt-2">
        <div className="h-10 w-full rounded-md bg-muted" />
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="h-14 rounded-lg bg-muted/60" />
        ))}
      </div>
    </div>
  );
}

export function TablePageSkeleton({ rows = 8 }: { rows?: number }) {
  return (
    <div className="animate-pulse space-y-6">
      <PageHeaderSkeleton withAction />
      <div className="flex flex-wrap gap-2">
        <div className="h-9 min-w-[200px] flex-1 rounded-md bg-muted" />
        <div className="h-9 w-24 rounded-md bg-muted" />
      </div>
      <div className="overflow-hidden rounded-lg border border-border/40">
        <div className="h-11 border-b border-border/40 bg-muted/40" />
        {Array.from({ length: rows }).map((_, i) => (
          <div
            key={i}
            className="flex h-14 items-center gap-4 border-b border-border/30 px-4 last:border-0"
          >
            <div className="h-4 flex-1 rounded bg-muted/60" />
            <div className="hidden h-4 w-20 rounded bg-muted/50 sm:block" />
            <div className="hidden h-4 w-16 rounded bg-muted/50 md:block" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function KanbanPageSkeleton() {
  return (
    <div className="animate-pulse space-y-6">
      <PageHeaderSkeleton withAction />
      <div className="flex flex-wrap gap-2">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="h-7 w-24 rounded-full bg-muted" />
        ))}
      </div>
      <div className="flex gap-3 overflow-hidden pb-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="h-[420px] w-[280px] shrink-0 rounded-xl bg-muted/60" />
        ))}
      </div>
    </div>
  );
}

export function LeadDetailSkeleton() {
  return (
    <div className="animate-pulse space-y-6">
      <div className="h-8 w-20 rounded-md bg-muted" />
      <PageHeaderSkeleton withAction />
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="h-64 rounded-lg bg-muted/60 lg:col-span-1" />
        <div className="h-96 rounded-lg bg-muted/50 lg:col-span-2" />
      </div>
    </div>
  );
}

export function SessionRunnerSkeleton() {
  return (
    <div className="animate-pulse space-y-6">
      <div className="h-8 w-32 rounded-md bg-muted" />
      <PageHeaderSkeleton />
      <div className="grid gap-6 lg:grid-cols-[1fr_280px]">
        <div className="space-y-4">
          <div className="h-6 w-40 rounded bg-muted" />
          <div className="h-48 rounded-lg bg-muted/60" />
          <div className="h-56 rounded-lg bg-muted/50" />
        </div>
        <div className="h-64 rounded-lg bg-muted/40" />
      </div>
    </div>
  );
}

export function GenericPageSkeleton() {
  return (
    <div className="animate-pulse space-y-6">
      <PageHeaderSkeleton />
      <div className="h-64 rounded-lg bg-muted/50" />
    </div>
  );
}