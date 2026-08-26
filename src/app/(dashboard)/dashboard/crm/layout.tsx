import dynamic from "next/dynamic";
import { CrmNav } from "@/components/modules/crm/crm-nav";

const GlobalSearch = dynamic(
  () =>
    import("@/components/modules/crm/global-search").then(
      (mod) => mod.GlobalSearch
    ),
  {
    loading: () => (
      <div className="h-9 w-full max-w-md animate-pulse rounded-md bg-muted" />
    ),
  }
);

export default function CrmLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-semibold tracking-tight md:text-3xl">
            CRM Jurídico
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Gestão comercial de leads, clientes e casos
          </p>
        </div>
        <GlobalSearch />
      </div>

      <CrmNav />

      {children}
    </div>
  );
}
