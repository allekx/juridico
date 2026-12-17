"use client";

import { UserPlus } from "lucide-react";
import { UserCreateForm } from "@/components/modules/admin/user-create-form";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

interface UserCreateDialogProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  showTrigger?: boolean;
}

export function UserCreateDialog({
  open,
  onOpenChange,
  showTrigger = true,
}: UserCreateDialogProps) {
  const controlled = open !== undefined && onOpenChange !== undefined;

  return (
    <Dialog {...(controlled ? { open, onOpenChange } : {})}>
      {showTrigger ? (
        <DialogTrigger asChild>
          <Button type="button" className="shrink-0">
            <UserPlus className="h-4 w-4" />
            Novo usuário
          </Button>
        </DialogTrigger>
      ) : null}
      <DialogContent size="lg" className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Novo usuário</DialogTitle>
          <DialogDescription>
            Cria login no Supabase e perfil no escritório. O acesso ao painel fica
            ativo imediatamente após salvar.
          </DialogDescription>
        </DialogHeader>
        <UserCreateForm onSuccess={() => onOpenChange?.(false)} />
      </DialogContent>
    </Dialog>
  );
}