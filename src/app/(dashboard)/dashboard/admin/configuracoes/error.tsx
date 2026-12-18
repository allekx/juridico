"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function AdminConfiguracoesError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[Admin Configuracoes]", error);
  }, [error]);

  return (
    <div className="mx-auto flex max-w-lg flex-col items-center gap-4 py-16 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-destructive/10 text-destructive">
        <AlertTriangle className="h-6 w-6" aria-hidden />
      </div>
      <div className="space-y-2">
        <h1 className="text-lg font-semibold">Configuracoes indisponiveis</h1>
        <p className="text-sm text-muted-foreground">
          Nao foi possivel carregar esta secao. Tente novamente em instantes ou
          volte ao painel principal.
        </p>
      </div>
      <div className="flex flex-wrap justify-center gap-2">
        <Button type="button" onClick={() => reset()}>
          Tentar novamente
        </Button>
        <Button type="button" variant="outline" asChild>
          <Link href="/dashboard">Ir ao painel</Link>
        </Button>
      </div>
    </div>
  );
}