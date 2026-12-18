"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { Loader2, Search, UserRound, UserX } from "lucide-react";
import {
  linkPopSessionClientAction,
  searchPopClientsAction,
} from "@/actions/pops/session";
import { clientRecordToAnswerPatch } from "@/lib/pops/client-field-patch";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { PopAnswersMap } from "@/types/pop-flow";

interface ClientOption {
  id: string;
  name: string;
  cpfCnpj: string | null;
  email: string | null;
  phone: string | null;
  city: string | null;
  state: string | null;
}

interface PopClientPickerProps {
  sessionId: string;
  linkedClientId: string | null;
  linkedClientName?: string | null;
  onClientLinked?: (data: {
    clientId: string;
    clientName: string;
    fields: PopAnswersMap;
  }) => void;
  onClientUnlinked?: () => void;
}

export function PopClientPicker({
  sessionId,
  linkedClientId,
  linkedClientName,
  onClientLinked,
  onClientUnlinked,
}: PopClientPickerProps) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<ClientOption[]>([]);
  const [searching, startSearch] = useTransition();
  const [linking, startLink] = useTransition();
  const [searchError, setSearchError] = useState<string | null>(null);
  const requestIdRef = useRef(0);

  const pending = searching || linking;

  function runSearch(term: string) {
    const q = term.trim();
    if (q.length < 2) {
      setResults([]);
      setSearchError(null);
      return;
    }

    const requestId = ++requestIdRef.current;
    startSearch(async () => {
      try {
        const list = await searchPopClientsAction(q);
        if (requestId !== requestIdRef.current) return;
        setResults(list);
        setSearchError(list.length === 0 ? "Nenhum cliente encontrado." : null);
      } catch {
        if (requestId !== requestIdRef.current) return;
        setResults([]);
        setSearchError("Nao foi possivel buscar. Tente novamente.");
      }
    });
  }

  useEffect(() => {
    const q = query.trim();
    if (q.length < 2) {
      setResults([]);
      setSearchError(null);
      return;
    }

    const timer = setTimeout(() => {
      void runSearch(q);
    }, 320);
    return () => clearTimeout(timer);
  }, [query]);

  function handleSearchSubmit(e: React.FormEvent) {
    e.preventDefault();
    runSearch(query);
  }

  function selectClient(client: ClientOption) {
    const fields = clientRecordToAnswerPatch(client);
    onClientLinked?.({
      clientId: client.id,
      clientName: client.name,
      fields,
    });
    setResults([]);

    startLink(async () => {
      const result = await linkPopSessionClientAction(sessionId, client.id);
      if (result && "error" in result && result.error) {
        setSearchError(result.error);
      }
    });
  }

  function clearClient() {
    onClientUnlinked?.();
    startLink(async () => {
      await linkPopSessionClientAction(sessionId, null);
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

        <form onSubmit={handleSearchSubmit} className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar por nome ou CPF (min. 2 caracteres)..."
              className="pl-9"
              inputSize="sm"
              autoComplete="off"
            />
            {searching ? (
              <Loader2
                className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 animate-spin text-muted-foreground"
                aria-hidden
              />
            ) : null}
          </div>
          <Button type="submit" size="sm" variant="secondary" disabled={pending}>
            Buscar
          </Button>
        </form>

        {searchError ? (
          <p className="text-xs text-muted-foreground">{searchError}</p>
        ) : null}

        {results.length > 0 ? (
          <ul className="max-h-48 space-y-1 overflow-y-auto rounded-md border bg-background p-1">
            {results.map((c) => (
              <li key={c.id}>
                <button
                  type="button"
                  disabled={pending}
                  onClick={() => selectClient(c)}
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