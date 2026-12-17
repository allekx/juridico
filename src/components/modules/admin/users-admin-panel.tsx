"use client";

import { useState } from "react";
import Link from "next/link";
import { Shield, UserCheck, UserPlus, Users, UserX } from "lucide-react";
import { ROLE_LABELS } from "@/constants/roles";
import type {
  OfficeUserRow,
  OfficeUserStats,
  OfficeUserStatusFilter,
} from "@/lib/admin/users-queries";
import { UserCreateDialog } from "@/components/modules/admin/user-create-dialog";
import { Button } from "@/components/ui/button";
import { UserRowActions } from "@/components/modules/admin/user-row-actions";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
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

const STATUS_FILTERS: {
  value: OfficeUserStatusFilter;
  label: string;
  href: string;
}[] = [
  { value: "active", label: "Ativos", href: "/dashboard/admin/usuarios" },
  {
    value: "inactive",
    label: "Inativos",
    href: "/dashboard/admin/usuarios?status=inactive",
  },
  {
    value: "all",
    label: "Todos",
    href: "/dashboard/admin/usuarios?status=all",
  },
];

interface UsersAdminPanelProps {
  users: OfficeUserRow[];
  stats: OfficeUserStats;
  statusFilter: OfficeUserStatusFilter;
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

function filterCount(
  filter: OfficeUserStatusFilter,
  stats: OfficeUserStats
): number | null {
  if (filter === "active") return stats.active;
  if (filter === "inactive") return stats.inactive;
  return stats.total;
}

export function UsersAdminPanel({
  users,
  stats,
  statusFilter,
  currentUserId,
}: UsersAdminPanelProps) {
  const [createOpen, setCreateOpen] = useState(false);
  const showStatusColumn = statusFilter !== "active";

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard
          label="Contas"
          value={String(stats.total)}
          hint="Cadastrados no escritório (ativos e inativos)"
          icon={Users}
        />
        <StatCard
          label="Ativos"
          value={String(stats.active)}
          hint="Exibidos por padrão nesta lista"
          icon={UserCheck}
        />
        <StatCard
          label="Administradores"
          value={String(stats.admins)}
          hint="Com permissão de administração"
          icon={Shield}
        />
      </div>

      <Card variant="elevated" className="overflow-hidden">
        <CardHeader className="flex flex-col gap-4 border-b border-border/60 bg-muted/30 px-6 py-5">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="min-w-0 space-y-1">
              <CardTitle className="text-base font-sans font-medium">
                Equipe com acesso ao sistema
              </CardTitle>
              <p className="text-sm text-muted-foreground">
                Por padrão mostramos apenas contas ativas. Use o filtro para ver
                inativos ou o histórico completo.
              </p>
            </div>
            <Button
              type="button"
              className="shrink-0"
              onClick={() => setCreateOpen(true)}
            >
              <UserPlus className="h-4 w-4" />
              Novo usuário
            </Button>
            <UserCreateDialog
              open={createOpen}
              onOpenChange={setCreateOpen}
              showTrigger={false}
            />
          </div>

          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filtrar por status"
          >
            {STATUS_FILTERS.map((item) => {
              const count = filterCount(item.value, stats);
              const isActive = statusFilter === item.value;
              return (
                <Link
                  key={item.value}
                  href={item.href}
                  role="tab"
                  aria-selected={isActive}
                  className={cn(
                    "inline-flex items-center gap-2 rounded-md border px-3 py-1.5 text-sm font-medium transition-colors",
                    isActive
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-card text-muted-foreground hover:border-primary/30 hover:text-foreground"
                  )}
                >
                  {item.value === "inactive" ? (
                    <UserX className="h-3.5 w-3.5" aria-hidden />
                  ) : null}
                  {item.label}
                  {count !== null && count > 0 ? (
                    <span
                      className={cn(
                        "rounded-sm px-1.5 py-0.5 text-[0.65rem] font-semibold tabular-nums",
                        isActive
                          ? "bg-primary-foreground/15 text-primary-foreground"
                          : "bg-muted text-muted-foreground"
                      )}
                    >
                      {count}
                    </span>
                  ) : null}
                </Link>
              );
            })}
          </div>
        </CardHeader>

        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table
              className={cn(
                "min-w-[48rem]",
                showStatusColumn && "min-w-[52rem]"
              )}
            >
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead className="pl-6">Nome</TableHead>
                  <TableHead>E-mail</TableHead>
                  <TableHead>Perfil</TableHead>
                  {showStatusColumn ? <TableHead>Status</TableHead> : null}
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
                      colSpan={showStatusColumn ? 7 : 6}
                      className="px-6 py-12 text-center text-sm text-muted-foreground"
                    >
                      {statusFilter === "inactive" ? (
                        <>
                          Nenhuma conta inativa. Contas desativadas aparecem
                          aqui para consulta ou reativação.
                        </>
                      ) : statusFilter === "all" ? (
                        "Nenhum usuário cadastrado."
                      ) : (
                        <>
                          Nenhum usuário ativo além de você. Use{" "}
                          <span className="font-medium text-foreground">
                            Novo usuário
                          </span>{" "}
                          para convidar a equipe.
                        </>
                      )}
                    </TableCell>
                  </TableRow>
                ) : (
                  users.map((user) => (
                    <TableRow
                      key={user.id}
                      className={cn(!user.isActive && "bg-muted/20")}
                    >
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
                      {showStatusColumn ? (
                        <TableCell>
                          {user.isActive ? (
                            <Badge variant="success">Ativo</Badge>
                          ) : (
                            <Badge variant="muted">Inativo</Badge>
                          )}
                        </TableCell>
                      ) : null}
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