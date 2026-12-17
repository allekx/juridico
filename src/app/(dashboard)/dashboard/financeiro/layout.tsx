import { FinancialNav } from "@/components/modules/financial/financial-nav";

export default function FinanceiroLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-semibold tracking-tight md:text-3xl">
          Gestão Financeira
        </h1>
      </div>

      <FinancialNav />

      {children}
    </div>
  );
}
