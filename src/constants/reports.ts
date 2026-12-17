import type { ReportType } from "@/types/reports";

export const REPORT_NAV_ITEMS: {
  id: ReportType;
  href: string;
  label: string;
}[] = [
  {
    id: "clientes",
    href: "/dashboard/relatorios/clientes",
    label: "Clientes",
  },
  {
    id: "casos",
    href: "/dashboard/relatorios/casos",
    label: "Casos",
  },
  {
    id: "advogados",
    href: "/dashboard/relatorios/advogados",
    label: "Advogados",
  },
  {
    id: "financeiro",
    href: "/dashboard/relatorios/financeiro",
    label: "Financeiro",
  },
  {
    id: "leads",
    href: "/dashboard/relatorios/leads",
    label: "Conversão de Leads",
  },
];

export const REPORT_TYPE_LABELS: Record<ReportType, string> = {
  clientes: "Clientes",
  casos: "Casos",
  advogados: "Advogados",
  financeiro: "Financeiro",
  leads: "Conversão de Leads",
};
