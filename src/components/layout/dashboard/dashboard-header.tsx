"use client";

import { Badge } from "@/components/ui/badge";
import { ROLE_LABELS } from "@/constants/roles";
import { NotificationBell } from "@/components/layout/dashboard/notification-bell";
import type { NotificationItem } from "@/lib/notifications/queries";
import type { UserRole } from "@prisma/client";

interface DashboardHeaderProps {
  userName: string;
  userRole: UserRole;
  notifications: NotificationItem[];
  unreadCount: number;
}

export function DashboardHeader({
  userName,
  userRole,
  notifications,
  unreadCount,
}: DashboardHeaderProps) {
  return (
    <header className="sticky top-0 z-40 flex h-16 items-center border-b border-border/60 bg-background px-4 lg:bg-background/95 lg:px-8 lg:backdrop-blur-md">
      <h1 className="font-display text-lg font-semibold lg:hidden">Dashboard</h1>
      <div className="ml-auto flex items-center gap-3">
        <NotificationBell
          notifications={notifications}
          unreadCount={unreadCount}
        />
        <Badge variant="gold" className="hidden sm:inline-flex">
          {ROLE_LABELS[userRole]}
        </Badge>
        <span className="text-sm font-medium text-foreground">{userName}</span>
      </div>
    </header>
  );
}
