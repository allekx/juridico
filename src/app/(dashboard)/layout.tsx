import { Suspense } from "react";
import type { Metadata } from "next";
import { DASHBOARD_ROLES } from "@/constants/roles";
import { DashboardShell } from "@/components/layout/dashboard/dashboard-shell";
import { DashboardHeader } from "@/components/layout/dashboard/dashboard-header";
import { requireRole } from "@/lib/auth/session";
import { getNotificationBellData } from "@/lib/notifications/queries";
import type { AuthUser } from "@/types/auth";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

async function DashboardHeaderWithNotifications({ user }: { user: AuthUser }) {
  const { notifications, unreadCount } = await getNotificationBellData(user.id);

  return (
    <DashboardHeader
      userName={user.name}
      userRole={user.role}
      notifications={notifications}
      unreadCount={unreadCount}
    />
  );
}

function DashboardHeaderFallback({ user }: { user: AuthUser }) {
  return (
    <DashboardHeader
      userName={user.name}
      userRole={user.role}
      notifications={[]}
      unreadCount={0}
    />
  );
}

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await requireRole(DASHBOARD_ROLES);

  return (
    <DashboardShell
      user={user}
      header={
        <Suspense fallback={<DashboardHeaderFallback user={user} />}>
          <DashboardHeaderWithNotifications user={user} />
        </Suspense>
      }
    >
      {children}
    </DashboardShell>
  );
}
