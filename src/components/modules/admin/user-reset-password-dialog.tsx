"use client";

import { useActionState, useEffect } from "react";
import { Loader2 } from "lucide-react";
import { resetOfficeUserPasswordAction } from "@/actions/admin/users";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { ActionResult } from "@/types/auth";

interface UserResetPasswordDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  userId: string;
  userName: string;
  onSuccess?: () => void;
}

export function UserResetPasswordDialog({
  open,
  onOpenChange,
  userId,
  userName,
  onSuccess,
}: UserResetPasswordDialogProps) {
  const [state, formAction, isPending] = useActionState<
    ActionResult | null,
    FormData
  >(resetOfficeUserPasswordAction, null);

  useEffect(() => {
    if (state?.success) {
      onOpenChange(false);
      onSuccess?.();
    }
  }, [state?.success, onOpenChange, onSuccess]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent size="md">
        <DialogHeader>
          <DialogTitle>Redefinir senha</DialogTitle>
        </DialogHeader>
        <p className="px-6 text-sm text-muted-foreground">
          Nova senha para <span className="text-foreground">{userName}</span>.
          O usuário entra em /login com esta senha.
        </p>
        <form
          key={open ? userId : "closed"}
          action={formAction}
          className="space-y-4 px-6 pb-6 pt-2"
        >
          <input type="hidden" name="userId" value={userId} />
          {state?.error && !state.success ? (
            <p className="text-sm text-destructive">{state.error}</p>
          ) : null}
          <div className="ds-input-group">
            <Label htmlFor={`password-${userId}`}>Nova senha</Label>
            <Input
              id={`password-${userId}`}
              name="password"
              type="password"
              required
              autoComplete="new-password"
              disabled={isPending}
            />
          </div>
          <div className="ds-input-group">
            <Label htmlFor={`confirm-${userId}`}>Confirmar senha</Label>
            <Input
              id={`confirm-${userId}`}
              name="confirmPassword"
              type="password"
              required
              autoComplete="new-password"
              disabled={isPending}
            />
          </div>
          <p className="text-xs text-muted-foreground">
            Mínimo 8 caracteres, com maiúscula, minúscula e número.
          </p>
          <div className="flex justify-end gap-2 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={isPending}
            >
              Cancelar
            </Button>
            <Button type="submit" disabled={isPending}>
              {isPending ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Salvando
                </>
              ) : (
                "Salvar senha"
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}