"use client";

import { useState, useTransition } from "react";
import { Search, UserRound, UserX } from "lucide-react";
import {
  linkPopSessionClientAction,
  searchPopClientsAction,
} from "@/actions/pops/session";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface ClientOption {
  id: string;
  name: string;
  cpfCnpj: string | null;
  email: string | null;
  phone: string | null;
}

interface PopClientPickerProps {
  sessionId: string;
  linkedClientId: string | null;
  linkedClientName?: string | null;
  onLinked?: () => void;
}

export function PopClientPicker({
  sessionId,
  linkedClientId,
  linkedClientName,
  onLinked,
}: PopClientPickerProps) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<ClientOption[]>([]);
  const [pending, start] = useTransition();

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    start(async () => {
      const list = await searchPopClientsAction(query.trim());
      setResults(list);
    });
  }

  function selectClient(clientId: string) {
    start(async () => {
      await linkPopSessionClientAction(sessionId, clientId);
      onLinked?.();
    });
  }

  function clearClient() {
    start(async () => {
      await linkPopSessionClientAction(sessionId, null);
      onLinked?.();
    });
  }

  return (
    <Card className="border-primary/15 bg-primary/[0.02]">
      <CardContent className="space-y-4 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm font-medium">Cliente do atendimento</p>
          {linkedClientId ? (
            <div className="flex items-center gap-2 text-sm">
              <UserRound className="h-4 w-4 text-primary" aria-hidden />
              <span>{linkedClientName ?? "Cliente vinculado"}</span>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                disabled={pending}
                onClick={clearClient}
              >
                <UserX className="h-4 w-4" />
                Desvincular
              </Button>
            </div>
          ) : (
            <span className="text-xs text-muted-foreground">
              Opcional: atendimento avulso sem cadastro
            </span>
          )}
        </div>

        <form onSubmit={handleSearch} className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar por nome ou CPF..."
              className="pl-9"
              inputSize="sm"
            />
          </div>
          <Button type="submit" size="sm" variant="secondary" disabled={pending}>
            Buscar
          </Button>
        </form>

        {results.length > 0 ? (
          <ul className="max-h-48 space-y-1 overflow-y-auto rounded-md border bg-background p-1">
            {results.map((c) => (
              <li key={c.id}>
                <button
                  type="button"
                  disabled={pending}
                  onClick={() => selectClient(c.id)}
                  className={cn(
                    "w-full rounded-md px-3 py-2 text-left text-sm hover:bg-muted",
                    linkedClientId === c.id && "bg-muted font-medium"
                  )}
                >
                  <span className="block">{c.name}</span>
                  <span className="text-xs text-muted-foreground">
                    {[c.cpfCnpj, c.phone, c.email].filter(Boolean).join(" · ")}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        ) : null}
      </CardContent>
    </Card>
  );
}