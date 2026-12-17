import type { Metadata } from "next";
import { withPermission } from "@/lib/auth/guards";
import {
  getOfficeUserStats,
  getOfficeUsers,
  parseOfficeUserStatusFilter,
} from "@/lib/admin/users-queries";
import { UsersAdminPanel } from "@/components/modules/admin/users-admin-panel";
import { PageHeader } from "@/components/ui/typography";

export const metadata: Metadata = {
  title: "Usuários | Administração",
};

interface AdminUsersPageProps {
  searchParams: Promise<{ status?: string }>;
}

export default async function AdminUsersPage({
  searchParams,
}: AdminUsersPageProps) {
  const user = await withPermission("admin:write");
  const params = await searchParams;
  const statusFilter = parseOfficeUserStatusFilter(params.status);

  const [users, stats] = await Promise.all([
    getOfficeUsers(user.officeId, statusFilter),
    getOfficeUserStats(user.officeId),
  ]);

  return (
    <div className="mx-auto w-full max-w-6xl space-y-8">
      <PageHeader title="Usuários" />

      <UsersAdminPanel
        users={users}
        stats={stats}
        statusFilter={statusFilter}
        currentUserId={user.id}
      />
    </div>
  );
}