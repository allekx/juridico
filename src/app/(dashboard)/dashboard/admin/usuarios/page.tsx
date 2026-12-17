import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { withPermission } from "@/lib/auth/guards";
import {
  getOfficeUserStats,
  getOfficeUsers,
  parseOfficeUserStatusFilter,
} from "@/lib/admin/users-queries";
import { UsersAdminPanel } from "@/components/modules/admin/users-admin-panel";
import { PageHeader } from "@/components/ui/typography";
import { Button } from "@/components/ui/button";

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
      <div className="space-y-4">
        <Button variant="ghost" size="sm" className="-ml-2 w-fit" asChild>
          <Link href="/dashboard/admin">
            <ArrowLeft className="h-4 w-4" />
            Administração
          </Link>
        </Button>
        <PageHeader
          title="Usuários do sistema"
          description="Gerencie logins da equipe, perfis de acesso e senhas iniciais em um só lugar."
        />
      </div>

      <UsersAdminPanel
        users={users}
        stats={stats}
        statusFilter={statusFilter}
        currentUserId={user.id}
      />
    </div>
  );
}