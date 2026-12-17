"use client";

import { useActionState, useEffect, useState } from "react";
import { Loader2, UserPlus } from "lucide-react";
import { createOfficeUserAction } from "@/actions/admin/users";
import { ROLE_LABELS, INTERNAL_ROLES } from "@/constants/roles";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { UserRole } from "@prisma/client";
import type { ActionResult } from "@/types/auth";

const ROLE_OPTIONS: UserRole[] = [...INTERNAL_ROLES, "CLIENT"];

export function UserCreateForm() {
  const [formKey, setFormKey] = useState(0);
  const [state, formAction, isPending] = useActionState<
    ActionResult<{ id: string; email: string; name: string }> | null,
    FormData
  >(createOfficeUserAction, null);

  useEffect(() => {
    if (state?.success) {
      setFormKey((key) => key + 1);
    }
  }, [state?.success]);

  return (
    <Card variant="elevated">
      <CardHeader className="flex flex-row items-center gap-3 pb-2">
        <div className="rounded-lg bg-muted p-2 text-gold">
          <UserPlus className="h-5 w-5" />
        </div>
        <div>
          <CardTitle className="text-base font-sans font-medium">
            Novo usuário
          </CardTitle>
          <p className="mt-1 text-sm text-muted-foreground">
            Cria login no Supabase e perfil no sistema do escritório.
          </p>
        </div>
      </CardHeader>
      <CardContent>
        {state?.success ? (
          <div
            className="mb-5 rounded-md border border-success/30 bg-success/10 px-4 py-3 text-sm"
            role="status"
          >
            <p className="font-medium text-success">
              Usuário criado com sucesso
            </p>
            <p className="mt-1 text-muted-foreground">
              <span className="text-foreground">{state.data?.name}</span> pode
              entrar em <span className="text-foreground">/login</span> com o
              e-mail <span className="text-foreground">{state.data?.email}</span>{" "}
              e a senha inicial que você definiu no formulário.
            </p>
          </div>
        ) : null}

        <form key={formKey} action={formAction} className="space-y-5">
          {state?.error && !state.success ? (
            <p className="text-sm text-destructive">{state.error}</p>
          ) : null}

          <div className="ds-input-group">
            <Label htmlFor="name">Nome completo</Label>
            <Input
              id="name"
              name="name"
              required
              autoComplete="name"
              disabled={isPending}
            />
          </div>

          <div className="ds-input-group">
            <Label htmlFor="email">E-mail</Label>
            <Input
              id="email"
              name="email"
              type="email"
              required
              autoComplete="off"
              disabled={isPending}
            />
          </div>

          <div className="ds-input-group">
            <Label htmlFor="role">Perfil de acesso</Label>
            <Select
              id="role"
              name="role"
              defaultValue="LAWYER"
              required
              disabled={isPending}
            >
              {ROLE_OPTIONS.map((role) => (
                <option key={role} value={role}>
                  {ROLE_LABELS[role]}
                </option>
              ))}
            </Select>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div className="ds-input-group">
              <Label htmlFor="password">Senha inicial</Label>
              <Input
                id="password"
                name="password"
                type="password"
                required
                autoComplete="new-password"
                disabled={isPending}
              />
            </div>
            <div className="ds-input-group">
              <Label htmlFor="confirmPassword">Confirmar senha</Label>
              <Input
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                required
                autoComplete="new-password"
                disabled={isPending}
              />
            </div>
          </div>

          <p className="text-xs text-muted-foreground">
            Mínimo 8 caracteres, com maiúscula, minúscula e número.
          </p>

          <Button type="submit" disabled={isPending} className="w-full sm:w-auto">
            {isPending ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Criando…
              </>
            ) : (
              "Criar usuário"
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}