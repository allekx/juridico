"use client";

import { useActionState, useEffect } from "react";
import { Loader2 } from "lucide-react";
import { resetOfficeUserPasswordAction } from "@/actions/admin/users";
import {
  Dialog,
  DialogBody,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { ActionResult } from "@/types/auth";

const fieldGroupClass = "ds-input-group gap-2.5";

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
      <DialogContent size="md" className="gap-0 p-0 sm:max-w-md">
        <DialogHeader className="space-y-2 px-6 py-5">
          <DialogTitle>Redefinir senha</DialogTitle>
          <DialogDescription className="leading-relaxed">
            Nova senha para{" "}
            <span className="font-medium text-foreground">{userName}</span>. O
            usuário entra em /login com esta senha.
          </DialogDescription>
        </DialogHeader>

        <form key={open ? userId : "closed"} action={formAction}>
          <input type="hidden" name="userId" value={userId} />

          <DialogBody className="space-y-5">
            {state?.error && !state.success ? (
              <p className="rounded-md border border-destructive/30 bg-destructive/10 px-3 py-2.5 text-sm text-destructive">
                {state.error}
              </p>
            ) : null}

            <div className={fieldGroupClass}>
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

            <div className={fieldGroupClass}>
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

            <p className="text-xs leading-relaxed text-muted-foreground">
              Mínimo 8 caracteres, com maiúscula, minúscula e número.
            </p>
          </DialogBody>

          <DialogFooter className="gap-2 sm:gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={isPending}
              className="w-full sm:w-auto"
            >
              Cancelar
            </Button>
            <Button type="submit" disabled={isPending} className="w-full sm:w-auto">
              {isPending ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Salvando...
                </>
              ) : (
                "Salvar senha"
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}