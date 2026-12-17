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
        setError(null);
        router.refresh();
      } else {
        setError(result.error ?? "Não foi possível atualizar o usuário");
      }
    });
  };

  return (
  <div className="inline-flex flex-col items-end gap-1">
      {error ? (
        <p className="max-w-[12rem] text-right text-[0.65rem] leading-snug text-destructive">
          {error}
        </p>
      ) : null}
      <div className="inline-flex items-center justify-end gap-0.5">
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="h-8 gap-1.5 px-2.5 text-xs"
          onClick={() => setResetOpen(true)}
        >
          <KeyRound className="h-3.5 w-3.5" />
          Senha
        </Button>
        {!isSelf ? (
          <Button
            type="button"
            variant={user.isActive ? "ghost" : "secondary"}
            size="sm"
            className="h-8 gap-1.5 px-2.5 text-xs"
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