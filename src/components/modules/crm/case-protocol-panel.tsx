"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, Copy, ExternalLink } from "lucide-react";
import { Legal } from "@/components/ui/typography";
import { Button } from "@/components/ui/button";

interface CaseProtocolPanelProps {
  protocol: string;
  clientDocument?: string | null;
  consultaPath?: string;
}

export function CaseProtocolPanel({
  protocol,
  clientDocument,
  consultaPath = "/consulta",
}: CaseProtocolPanelProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(protocol);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* ignore */
    }
  }

  const hasDocument = Boolean(clientDocument?.replace(/\D/g, "").length);

  return (
    <div className="rounded-md border border-gold/25 bg-gold-muted/30 p-3 space-y-2">
      <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
        Protocolo para consulta no site
      </p>
      <div className="flex flex-wrap items-center gap-2">
        <Legal className="text-base font-semibold text-foreground">
          {protocol}
        </Legal>
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="h-8"
          onClick={handleCopy}
        >
          {copied ? (
            <Check className="h-3.5 w-3.5" />
          ) : (
            <Copy className="h-3.5 w-3.5" />
          )}
          {copied ? "Copiado" : "Copiar"}
        </Button>
      </div>
      <p className="text-xs text-muted-foreground leading-relaxed">
        O cliente acessa{" "}
        <Link
          href={consultaPath}
          className="font-medium text-foreground underline-offset-2 hover:underline"
          target="_blank"
          rel="noopener noreferrer"
        >
          Consulta de andamento
          <ExternalLink className="ml-1 inline h-3 w-3" />
        </Link>{" "}
        com o CPF/CNPJ cadastrado e este protocolo.
      </p>
      {!hasDocument ? (
        <p className="text-xs text-amber-700 dark:text-amber-400">
          Cadastre o CPF/CNPJ do cliente no caso para a consulta p\u00fablica
          funcionar.
        </p>
      ) : null}
    </div>
  );
}