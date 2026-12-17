import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ADMIN_ROLES } from "@/constants/roles";
import { withRole } from "@/lib/auth/guards";
import { getOfficeUsers } from "@/lib/admin/users-queries";
import { UserCreateForm } from "@/components/modules/admin/user-create-form";
import { UsersTable } from "@/components/modules/admin/users-table";
import { PageHeader } from "@/components/ui/typography";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Usuários | Administração",
};

export default async function AdminUsersPage() {
  const user = await withRole(ADMIN_ROLES);

  const users = await getOfficeUsers(user.officeId);

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-4">
          <Button variant="ghost" size="sm" className="-ml-2 w-fit" asChild>
            <Link href="/dashboard/admin">
              <ArrowLeft className="h-4 w-4" />
              Administração
            </Link>
          </Button>
          <PageHeader
            title="Usuários do sistema"
            description="Crie contas para advogados, assistentes e demais perfis com acesso ao painel"
          />
        </div>
      </div>

      <div className="grid gap-8 xl:grid-cols-[minmax(0,22rem)_1fr] xl:items-start">
        <UserCreateForm />
        <UsersTable users={users} currentUserId={user.id} />
      </div>
    </div>
  );
}