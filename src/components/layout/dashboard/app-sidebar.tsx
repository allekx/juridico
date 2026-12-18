"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useState } from "react";
import {
  LayoutDashboard,
  Users,
  Kanban,
  Calendar,
  CheckSquare,
  FileText,
  DollarSign,
  FileBarChart,
  Settings,
  Newspaper,
  Menu,
  X,
  UserCog,
  UserCircle,
  Briefcase,
  Building2,
  Shield,
  ScrollText,
  SlidersHorizontal,
  ListChecks,
} from "lucide-react";
import { BRAND } from "@/constants/brand";
import { ROLE_LABELS } from "@/constants/roles";
import { hasPermission } from "@/lib/auth/permissions";
import { AppNavLink } from "@/components/shared/navigation/app-nav-link";
import {
  SidebarNavFolder,
  type SidebarNavItem,
} from "@/components/shared/navigation/sidebar-nav-folder";
import { LogoutButton } from "@/components/shared/auth/logout-button";
import { Separator } from "@/components/ui/separator";
import { useOverlayMenu } from "@/hooks/use-overlay-menu";
import { cn } from "@/lib/utils";
import type { AuthUser } from "@/types/auth";

const ESCRITORIO_ITEMS: SidebarNavItem[] = [
  {
    href: "/dashboard/crm",
    label: "CRM",
    icon: <Users className="h-4 w-4" strokeWidth={1.5} />,
    permission: "crm:read",
  },
  {
    href: "/dashboard/clientes",
    label: "Clientes",
    icon: <UserCircle className="h-4 w-4" strokeWidth={1.5} />,
    permission: "crm:read",
  },
  {
    href: "/dashboard/casos",
    label: "Casos",
    icon: <Briefcase className="h-4 w-4" strokeWidth={1.5} />,
    permission: "crm:read",
  },
  {
    href: "/dashboard/kanban",
    label: "Kanban",
    icon: <Kanban className="h-4 w-4" strokeWidth={1.5} />,
    permission: "crm:read",
  },
  {
    href: "/dashboard/agenda",
    label: "Agenda",
    icon: <Calendar className="h-4 w-4" strokeWidth={1.5} />,
    permission: "agenda:read",
  },
  {
    href: "/dashboard/tarefas",
    label: "Tarefas",
    icon: <CheckSquare className="h-4 w-4" strokeWidth={1.5} />,
    permission: "tarefas:read",
  },
  {
    href: "/dashboard/documentos",
    label: "Documentos",
    icon: <FileText className="h-4 w-4" strokeWidth={1.5} />,
    permission: "documentos:read",
  },
  {
    href: "/dashboard/pops",
    label: "POPs",
    icon: <ListChecks className="h-4 w-4" strokeWidth={1.5} />,
    permission: "pops:read",
  },
];

const ADMINISTRACAO_ITEMS: SidebarNavItem[] = [
  {
    href: "/dashboard/admin/usuarios",
    label: "Usuários",
    icon: <UserCog className="h-4 w-4" strokeWidth={1.5} />,
    permission: "admin:write",
  },
  {
    href: "/dashboard/admin/auditoria",
    label: "Auditoria",
    icon: <ScrollText className="h-4 w-4" strokeWidth={1.5} />,
    permission: "admin:read",
  },
  {
    href: "/dashboard/admin/lgpd",
    label: "Conformidade LGPD",
    icon: <Shield className="h-4 w-4" strokeWidth={1.5} />,
    permission: "admin:read",
  },
  {
    href: "/dashboard/admin/configuracoes",
    label: "Configurações",
    icon: <SlidersHorizontal className="h-4 w-4" strokeWidth={1.5} />,
    permission: "admin:read",
  },
];

const NAV_ITEMS: SidebarNavItem[] = [
  {
    href: "/dashboard",
    label: "Dashboard",
    icon: <LayoutDashboard className="h-4 w-4" strokeWidth={1.5} />,
    permission: "dashboard:read",
    exact: true,
  },
  {
    href: "/dashboard/financeiro",
    label: "Financeiro",
    icon: <DollarSign className="h-4 w-4" strokeWidth={1.5} />,
    permission: "financeiro:read",
  },
  {
    href: "/dashboard/relatorios",
    label: "Relatórios",
    icon: <FileBarChart className="h-4 w-4" strokeWidth={1.5} />,
    permission: "relatorios:read",
  },
  {
    href: "/dashboard/blog",
    label: "Blog",
    icon: <Newspaper className="h-4 w-4" strokeWidth={1.5} />,
    permission: "blog:read",
  },
];

interface AppSidebarProps {
  user: AuthUser;
}

export function AppSidebar({ user }: AppSidebarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeMenu = useCallback(() => setMobileOpen(false), []);
  const toggleMenu = useCallback(() => setMobileOpen((open) => !open), []);

  useOverlayMenu(mobileOpen, closeMenu);

  const visibleItems = NAV_ITEMS.filter(
    (item) => !item.permission || hasPermission(user.role, item.permission)
  );

  const dashboardItem = visibleItems.find((item) => item.href === "/dashboard");
  const itemsAfterEscritorio = visibleItems.filter(
    (item) => item.href !== "/dashboard"
  );

  const nav = (
    <>
      {dashboardItem ? (
        <AppNavLink
          href={dashboardItem.href}
          label={dashboardItem.label}
          icon={dashboardItem.icon}
          exact={dashboardItem.exact}
          trackPending={false}
          onClick={closeMenu}
        />
      ) : null}

      <SidebarNavFolder
        label="Escritório"
        icon={<Building2 className="h-4 w-4" strokeWidth={1.5} />}
        items={ESCRITORIO_ITEMS}
        role={user.role}
        onNavigate={closeMenu}
      />

      {itemsAfterEscritorio.map((item) => (
        <AppNavLink
          key={item.href}
          href={item.href}
          label={item.label}
          icon={item.icon}
          exact={item.exact}
          trackPending={false}
          onClick={closeMenu}
        />
      ))}

      <SidebarNavFolder
        label="Administração"
        icon={<Settings className="h-4 w-4" strokeWidth={1.5} />}
        items={ADMINISTRACAO_ITEMS}
        role={user.role}
        onNavigate={closeMenu}
      />
    </>
  );

  return (
    <>
      <button
        type="button"
        className="fixed bottom-4 right-4 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg lg:hidden"
        onClick={toggleMenu}
        aria-expanded={mobileOpen}
        aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
      >
        {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>

      <button
        type="button"
        aria-label="Fechar menu"
        className={cn(
          "fixed inset-0 z-30 bg-black/40 transition-opacity duration-200 lg:hidden",
          mobileOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        )}
        onClick={closeMenu}
        tabIndex={mobileOpen ? 0 : -1}
      />

      <aside
        className={cn(
          "ds-sidebar flex h-screen w-64 shrink-0 flex-col",
          "fixed inset-y-0 left-0 z-40 transition-transform duration-200 ease-out will-change-transform lg:sticky lg:top-0 lg:z-auto lg:will-change-auto",
          mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        )}
      >
        <div className="flex h-16 items-center border-b border-sidebar-border px-4">
          <Link
            href="/dashboard"
            className="block w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60 rounded-sm"
            onClick={closeMenu}
          >
            <Image
              src={BRAND.assets.dashboardSidebar}
              alt={BRAND.name}
              width={800}
              height={307}
              priority
              className="h-9 w-auto max-w-full object-contain object-left"
            />
          </Link>
        </div>

        <nav className="flex-1 space-y-0.5 overflow-y-auto overscroll-contain p-3">
          {nav}
        </nav>

        <div className="border-t border-sidebar-border p-4">
          <div className="mb-3 rounded-md bg-sidebar-accent px-3 py-2.5">
            <p className="truncate text-sm font-medium">{user.name}</p>
            <p className="text-xs text-sidebar-foreground/60">
              {ROLE_LABELS[user.role]}
            </p>
          </div>
          <Separator className="mb-3 bg-sidebar-border" />
          <LogoutButton variant="ghost" sidebar />
        </div>
      </aside>
    </>
  );
}
