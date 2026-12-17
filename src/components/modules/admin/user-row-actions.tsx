"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { KeyRound, UserCheck, UserX } from "lucide-react";
import { setOfficeUserActiveAction } from "@/actions/admin/users";
import { UserResetPasswordDialog } from "@/components/modules/admin/user-reset-password-dialog";
import { Button } from "@/components/ui/button";
import type { OfficeUserRow } from "@/lib/admin/users-queries";

interface UserRowActionsProps {
  user: OfficeUserRow;
  currentUserId: string;
}

export function UserRowActions({ user, currentUserId }: UserRowActionsProps) {
  const router = useRouter();
  const [resetOpen, setResetOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const isSelf = user.id === currentUserId;

  const toggleActive = () => {
    setError(null);
    const nextActive = !user.isActive;
    const label = nextActive ? "reativar" : "desativar";
    if (
      !window.confirm(
        `Deseja ${label} o acesso de ${user.name}?${
          !nextActive
            ? " A pessoa não conseguirá entrar no painel até ser reativada."
            : ""
        }`
      )
    ) {
      return;
    }

    startTransition(async () => {
      const result = await setOfficeUserActiveAction(user.id, nextActive);
      if (result.success) {
        router.refresh();
      } else {
        setError(result.error ?? "Não foi possível atualizar o usuário");
      }
    });
  };

  return (
    <div className="flex flex-col items-end gap-2">
      {error ? (
        <p className="max-w-[14rem] text-right text-xs text-destructive">
          {error}
        </p>
      ) : null}
      <div className="flex flex-wrap justify-end gap-1">
        <Button
          type="button"
          variant="ghost"
          size="sm"
          className="h-8 px-2 text-xs"
          onClick={() => setResetOpen(true)}
        >
          <KeyRound className="h-3.5 w-3.5" />
          Senha
        </Button>
        {!isSelf ? (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="h-8 px-2 text-xs"
            disabled={isPending}
            onClick={toggleActive}
          >
            {user.isActive ? (
              <>
                <UserX className="h-3.5 w-3.5" />
                Desativar
              </>
            ) : (
              <>
                <UserCheck className="h-3.5 w-3.5" />
                Reativar
              </>
            )}
          </Button>
        ) : null}
      </div>
      <UserResetPasswordDialog
        open={resetOpen}
        onOpenChange={setResetOpen}
        userId={user.id}
        userName={user.name}
        onSuccess={() => router.refresh()}
      />
    </div>
  );
}