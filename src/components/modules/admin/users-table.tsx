"use client";

import { ROLE_LABELS } from "@/constants/roles";
import type { OfficeUserRow } from "@/lib/admin/users-queries";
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

function formatDateTime(date: Date | null): string {
  if (!date) return "Ainda não";
  return new Intl.DateTimeFormat("pt-BR", {
    dateStyle: "short",
    timeStyle: "short",
  }).format(new Date(date));
}

interface UsersTableProps {
  users: OfficeUserRow[];
  currentUserId: string;
}

export function UsersTable({ users, currentUserId }: UsersTableProps) {
  const activeCount = users.filter((u) => u.isActive).length;

  return (
    <Card variant="elevated">
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-sans font-medium">
          Usuários do escritório
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          {activeCount} ativo{activeCount === 1 ? "" : "s"} de {users.length}{" "}
          {users.length === 1 ? "conta" : "contas"}
        </p>
      </CardHeader>
      <CardContent className="overflow-x-auto p-0 sm:p-6 sm:pt-0">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Nome</TableHead>
              <TableHead>E-mail</TableHead>
              <TableHead>Perfil</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="hidden md:table-cell">Último login</TableHead>
              <TableHead className="hidden lg:table-cell">Criado em</TableHead>
              <TableHead className="text-right">Ações</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {users.map((user) => (
              <TableRow key={user.id}>
                <TableCell className="font-medium">
                  {user.name}
                  {user.id === currentUserId ? (
                    <span className="ml-2 text-xs text-muted-foreground">
                      (você)
                    </span>
                  ) : null}
                </TableCell>
                <TableCell className="text-muted-foreground">{user.email}</TableCell>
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
                <TableCell className="hidden text-muted-foreground md:table-cell">
                  {formatDateTime(user.lastLogin)}
                </TableCell>
                <TableCell className="hidden text-muted-foreground lg:table-cell">
                  {formatDateTime(user.createdAt)}
                </TableCell>
                <TableCell className="text-right align-top">
                  <UserRowActions user={user} currentUserId={currentUserId} />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}