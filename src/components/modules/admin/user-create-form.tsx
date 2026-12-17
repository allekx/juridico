"use client";

import { useActionState, useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { createOfficeUserAction } from "@/actions/admin/users";
import { ROLE_LABELS, INTERNAL_ROLES } from "@/constants/roles";
import { Button } from "@/components/ui/button";
import {
  DialogBody,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import type { UserRole } from "@prisma/client";
import type { ActionResult } from "@/types/auth";

const ROLE_OPTIONS: UserRole[] = [...INTERNAL_ROLES, "CLIENT"];

const fieldGroupClass = "ds-input-group gap-2.5";

interface UserCreateFormProps {
  onSuccess?: () => void;
}

export function UserCreateForm({ onSuccess }: UserCreateFormProps) {
  const router = useRouter();
  const [formKey, setFormKey] = useState(0);
  const [state, formAction, isPending] = useActionState<
    ActionResult<{ id: string; email: string; name: string }> | null,
    FormData
  >(createOfficeUserAction, null);

  useEffect(() => {
    if (state?.success) {
      setFormKey((key) => key + 1);
      router.refresh();
      onSuccess?.();
    }
  }, [state?.success, onSuccess, router]);

  return (
    <form key={formKey} action={formAction}>
      <DialogBody className="space-y-6">
        {state?.success ? (
          <div
            className="rounded-md border border-success/30 bg-success/10 px-4 py-3 text-sm"
            role="status"
          >
            <p className="font-medium text-success">Usuário criado com sucesso</p>
            <p className="mt-2 leading-relaxed text-muted-foreground">
              <span className="font-medium text-foreground">{state.data?.name}</span>{" "}
              pode acessar{" "}
              <span className="font-medium text-foreground">/login</span> com{" "}
              <span className="font-medium text-foreground">{state.data?.email}</span> e
              a senha que você definiu.
            </p>
          </div>
        ) : null}

        {state?.error && !state.success ? (
          <p className="rounded-md border border-destructive/30 bg-destructive/10 px-3 py-2.5 text-sm text-destructive">
            {state.error}
          </p>
        ) : null}

        <div className={fieldGroupClass}>
          <Label htmlFor="admin-user-name">Nome completo</Label>
          <Input
            id="admin-user-name"
            name="name"
            required
            placeholder="Ex.: Dra. Maria Silva"
            autoComplete="name"
            disabled={isPending}
          />
        </div>

        <div className={fieldGroupClass}>
          <Label htmlFor="admin-user-email">E-mail</Label>
          <Input
            id="admin-user-email"
            name="email"
            type="email"
            required
            placeholder="nome@exemplo.com"
            autoComplete="off"
            disabled={isPending}
          />
        </div>

        <div className={fieldGroupClass}>
          <Label htmlFor="admin-user-role">Perfil de acesso</Label>
          <Select
            id="admin-user-role"
            name="role"
            defaultValue="LAWYER"
            required
            disabled={isPending}
            className="w-full"
          >
            {ROLE_OPTIONS.map((role) => (
              <option key={role} value={role}>
                {ROLE_LABELS[role]}
              </option>
            ))}
          </Select>
          <p className="pt-1 text-xs leading-relaxed text-muted-foreground">
            Advogado, assistente e financeiro acessam o painel; cliente usa o
            portal.
          </p>
        </div>

        <div className="space-y-3">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className={`${fieldGroupClass} min-w-0`}>
              <Label htmlFor="admin-user-password">Senha inicial</Label>
              <Input
                id="admin-user-password"
                name="password"
                type="password"
                required
                autoComplete="new-password"
                disabled={isPending}
              />
            </div>
            <div className={`${fieldGroupClass} min-w-0`}>
              <Label htmlFor="admin-user-confirm">Confirmar senha</Label>
              <Input
                id="admin-user-confirm"
                name="confirmPassword"
                type="password"
                required
                autoComplete="new-password"
                disabled={isPending}
              />
            </div>
          </div>
          <p className="text-xs leading-relaxed text-muted-foreground">
            Mínimo 8 caracteres, com maiúscula, minúscula e número. Envie a senha
            ao usuário por um canal seguro.
          </p>
        </div>
      </DialogBody>

      <DialogFooter>
        <Button type="submit" disabled={isPending} className="w-full sm:w-auto sm:min-w-[10rem]">
          {isPending ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Criando...
            </>
          ) : (
            "Criar usuário"
          )}
        </Button>
      </DialogFooter>
    </form>
  );
}