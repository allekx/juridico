"use client";

import { ADMIN_SETTINGS_NAV_ITEMS } from "@/constants/admin-settings";
import { AppTabNavLink } from "@/components/shared/navigation/app-nav-link";

export function AdminSettingsNav() {
  return (
    <nav className="flex gap-1 overflow-x-auto border-b border-border/60 pb-px">
      {ADMIN_SETTINGS_NAV_ITEMS.map((item) => (
        <AppTabNavLink
          key={item.href}
          href={item.href}
          label={item.label}
          exact={item.exact}
        />
      ))}
    </nav>
  );
}