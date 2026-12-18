export const ADMIN_SETTINGS_NAV_ITEMS = [
  {
    href: "/dashboard/admin/configuracoes",
    label: "Visao geral",
    exact: true,
  },
  {
    href: "/dashboard/admin/configuracoes/financeiro",
    label: "Financeiro",
    exact: false,
  },
] as const;

export const ADMIN_SETTINGS_SECTIONS = [
  {
    href: "/dashboard/admin/configuracoes/financeiro",
    title: "Financeiro",
    description:
      "Parametros do modulo, valores padrao para recebimentos e pagamentos.",
    permission: "admin:read" as const,
  },
] as const;