"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function KanbanError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[Kanban Juridico]", error);
  }, [error]);

  return (
    <div className="mx-auto flex max-w-lg flex-col items-center gap-4 py-16 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-destructive/10 text-destructive">
        <AlertTriangle className="h-6 w-6" aria-hidden />
      </div>
      <div className="space-y-2">
        <h1 className="text-lg font-semibold">Kanban indisponivel no momento</h1>
        <p className="text-sm text-muted-foreground">
          Nao foi possivel carregar o quadro de processos. A equipe pode tentar
          novamente; se persistir, contate o suporte interno.
        </p>
      </div>
      <div className="flex flex-wrap justify-center gap-2">
        <Button type="button" onClick={() => reset()}>
          Tentar novamente
        </Button>
        <Button type="button" variant="outline" asChild>
          <Link href="/dashboard/crm/casos">Ver lista de casos</Link>
        </Button>
      </div>
    </div>
  );
}