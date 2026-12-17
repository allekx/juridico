"use client";

import { useMemo, useState } from "react";
import { Shield, UserCheck, UserPlus, Users } from "lucide-react";
import { ROLE_LABELS } from "@/constants/roles";
import type { OfficeUserRow } from "@/lib/admin/users-queries";
import { UserCreateDialog } from "@/components/modules/admin/user-create-dialog";
import { Button } from "@/components/ui/button";
import { UserRowActions } from "@/components/modules/admin/user-row-actions";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

function formatDateTime(date: Date | string | null): string {
  if (!date) return "Ainda não";
  return new Intl.DateTimeFormat("pt-BR", {
    dateStyle: "short",
    timeStyle: "short",
  }).format(new Date(date));
}

interface UsersAdminPanelProps {
  users: OfficeUserRow[];
  currentUserId: string;
}

function StatCard({
  label,
  value,
  hint,
  icon: Icon,
}: {
  label: string;
  value: string;
  hint: string;
  icon: typeof Users;
}) {
  return (
    <Card variant="elevated" className="min-w-0">
      <CardContent className="flex items-start gap-3 p-5">
        <div className="rounded-lg bg-muted p-2 text-gold">
          <Icon className="h-5 w-5" strokeWidth={1.5} />
        </div>
        <div className="min-w-0">
          <p className="text-xs font-medium uppercase tracking-[0.12em] text-muted-foreground">
            {label}
          </p>
          <p className="mt-1 font-display text-2xl font-semibold tabular-nums">
            {value}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">{hint}</p>
        </div>
      </CardContent>
    </Card>
  );
}

export function UsersAdminPanel({ users, currentUserId }: UsersAdminPanelProps) {
  const [createOpen, setCreateOpen] = useState(false);

  const stats = useMemo(() => {
    const active = users.filter((u) => u.isActive).length;
    const admins = users.filter((u) => u.role === "ADMIN" && u.isActive).length;
    return { active, admins, total: users.length };
  }, [users]);

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard
          label="Contas"
          value={String(stats.total)}
          hint="Usuários cadastrados no escritório"
          icon={Users}
        />
        <StatCard
          label="Ativos"
          value={String(stats.active)}
          hint="Com acesso ao login liberado"
          icon={UserCheck}
        />
        <StatCard
          label="Administradores"
          value={String(stats.admins)}
          hint="Podem gerenciar usuários e auditoria"
          icon={Shield}
        />
      </div>

      <Card variant="elevated" className="overflow-hidden">
        <CardHeader className="flex flex-col gap-4 border-b border-border/60 bg-muted/30 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0 space-y-1">
            <CardTitle className="text-base font-sans font-medium">
              Equipe com acesso ao sistema
            </CardTitle>
            <p className="text-sm text-muted-foreground">
              Redefina senhas ou desative contas quando alguem sair do
              escritório.
            </p>
          </div>
          <Button type="button" className="shrink-0" onClick={() => setCreateOpen(true)}>
            <UserPlus className="h-4 w-4" />
            Novo usuário
          </Button>
          <UserCreateDialog
            open={createOpen}
            onOpenChange={setCreateOpen}
            showTrigger={false}
          />
        </CardHeader>

        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table className="min-w-[52rem]">
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead className="pl-6">Nome</TableHead>
                  <TableHead>E-mail</TableHead>
                  <TableHead>Perfil</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="hidden md:table-cell">
                    Último login
                  </TableHead>
                  <TableHead className="hidden lg:table-cell">
                    Cadastro
                  </TableHead>
                  <TableHead className="pr-6 text-right">Ações</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {users.length === 0 ? (
                  <TableRow>
                    <TableCell
                      colSpan={7}
                      className="px-6 py-12 text-center text-sm text-muted-foreground"
                    >
                      Nenhum usuário além do administrador. Clique em{" "}
                      <span className="font-medium text-foreground">
                        Novo usuário
                      </span>{" "}
                      para convidar a equipe.
                    </TableCell>
                  </TableRow>
                ) : (
                  users.map((user) => (
                    <TableRow key={user.id}>
                      <TableCell className="max-w-[14rem] pl-6 font-medium">
                        <span className="line-clamp-2">{user.name}</span>
                        {user.id === currentUserId ? (
                          <span className="mt-0.5 block text-xs font-normal text-muted-foreground">
                            Sua conta
                          </span>
                        ) : null}
                      </TableCell>
                      <TableCell className="whitespace-nowrap text-muted-foreground">
                        {user.email}
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{ROLE_LABELS[user.role]}</Badge>
                      </TableCell>
                      <TableCell>
                        {user.isActive ? (
                          <Badge variant="success">Ativo</Badge>
                        ) : (
                          <Badge variant="muted">Inativo</Badge>
                        )}
                      </TableCell>
                      <TableCell className="hidden whitespace-nowrap text-muted-foreground md:table-cell">
                        {formatDateTime(user.lastLogin)}
                      </TableCell>
                      <TableCell className="hidden whitespace-nowrap text-muted-foreground lg:table-cell">
                        {formatDateTime(user.createdAt)}
                      </TableCell>
                      <TableCell className="pr-6 text-right align-middle">
                        <UserRowActions
                          user={user}
                          currentUserId={currentUserId}
                        />
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}