"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const STORAGE_KEY = "lgpd-cookie-consent-v1";

async function persistCookieConsent() {
  try {
    const response = await fetch("/api/lgpd/cookie-consent", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
    });

    if (!response.ok) {
      console.warn("[cookies] Falha ao registrar consentimento no servidor");
    }
  } catch {
    console.warn("[cookies] Registro de consentimento indisponível");
  }
}

export function CookieConsentBanner() {
  const [visible, setVisible] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const accepted = localStorage.getItem(STORAGE_KEY);
    if (!accepted) setVisible(true);
  }, []);

  function accept() {
    localStorage.setItem(STORAGE_KEY, new Date().toISOString());
    setVisible(false);
    setSaving(true);
    void persistCookieConsent().finally(() => setSaving(false));
  }

  if (!visible) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-card p-4 shadow-lg md:bg-card/95 md:p-6 md:backdrop-blur">
      <div className="ds-container flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <p className="max-w-3xl text-sm text-muted-foreground">
          Utilizamos cookies e tecnologias semelhantes para melhorar sua
          experiência, analisar o uso do site e cumprir obrigações legais.
          Ao continuar, você concorda com nossa{" "}
          <Link href="/privacidade" className="text-primary hover:underline">
            Política de Privacidade
          </Link>{" "}
          e{" "}
          <Link href="/termos" className="text-primary hover:underline">
            Termos de Uso
          </Link>
          .
        </p>
        <div className="flex shrink-0 gap-2">
          <Button size="sm" onClick={accept} disabled={saving}>
            {saving ? "Salvando..." : "Aceitar"}
          </Button>
          <Button size="sm" variant="outline" asChild>
            <Link href="/privacidade">Saiba mais</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
