"use client";

import { useEffect, useId, useState } from "react";
import { ChevronDown } from "lucide-react";
import { usePathname } from "next/navigation";
import { AppNavLink } from "@/components/shared/navigation/app-nav-link";
import { hasPermission } from "@/lib/auth/permissions";
import { cn } from "@/lib/utils";
import type { UserRole } from "@/types/auth";

export interface SidebarNavItem {
  href: string;
  label: string;
  icon: React.ReactNode;
  permission?: Parameters<typeof hasPermission>[1];
  exact?: boolean;
}

interface SidebarNavFolderProps {
  label: string;
  icon: React.ReactNode;
  items: SidebarNavItem[];
  role: UserRole;
  onNavigate?: () => void;
}

function isItemActive(pathname: string, item: SidebarNavItem): boolean {
  if (item.exact) {
    return pathname === item.href;
  }
  return pathname === item.href || pathname.startsWith(`${item.href}/`);
}

export function SidebarNavFolder({
  label,
  icon,
  items,
  role,
  onNavigate,
}: SidebarNavFolderProps) {
  const pathname = usePathname();
  const panelId = useId();

  const visibleItems = items.filter(
    (item) => !item.permission || hasPermission(role, item.permission)
  );

  const hasActiveChild = visibleItems.some((item) =>
    isItemActive(pathname, item)
  );

  const [open, setOpen] = useState(hasActiveChild);

  useEffect(() => {
    if (hasActiveChild) {
      setOpen(true);
    }
  }, [hasActiveChild]);

  if (visibleItems.length === 0) {
    return null;
  }

  return (
    <div className="space-y-0.5">
      <button
        type="button"
        className={cn(
          "ds-sidebar-item w-full",
          hasActiveChild && "text-sidebar-foreground"
        )}
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls={panelId}
      >
        {icon}
        <span className="flex-1 truncate text-left">{label}</span>
        <ChevronDown
          className={cn(
            "h-4 w-4 shrink-0 opacity-70 transition-transform duration-200",
            open && "rotate-180"
          )}
          aria-hidden
        />
      </button>

      <div
        id={panelId}
        className={cn(
          "grid transition-[grid-template-rows] duration-200 ease-out",
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        )}
      >
        <div className="overflow-hidden">
          <div className="space-y-0.5 border-l border-sidebar-border/80 py-0.5 pl-2 ml-4">
            {visibleItems.map((item) => (
              <AppNavLink
                key={item.href}
                href={item.href}
                label={item.label}
                icon={item.icon}
                exact={item.exact}
                trackPending={false}
                className="py-2"
                onClick={onNavigate}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}