"use client";

import { useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { NAV_LINKS, OFFICE_INFO } from "@/constants/office-info";
import { OfficeLogo } from "@/components/layout/public/office-logo";
import { PublicNavLink } from "@/components/layout/public/public-nav-link";
import { cn } from "@/lib/utils";

export function PublicHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="site-dark sticky top-0 z-50 border-b border-white/[0.06]">
      <div className="hidden border-b border-white/[0.06] md:block">
        <div className="ds-container flex h-10 items-center justify-between">
          <p className="text-[0.68rem] uppercase tracking-[0.18em] text-[hsl(var(--site-dark-foreground)/0.45)]">
            {OFFICE_INFO.hours}
          </p>
          <a
            href={`tel:${OFFICE_INFO.phone.replace(/\D/g, "")}`}
            className="inline-flex items-center gap-2 text-[0.68rem] font-medium uppercase tracking-[0.14em] text-gold transition-opacity hover:opacity-80"
          >
            <Phone className="h-3 w-3" strokeWidth={1.5} />
            {OFFICE_INFO.phone}
          </a>
        </div>
      </div>

      <div className="ds-container flex h-[4.5rem] items-center justify-between">
        <OfficeLogo variant="light" />

        <nav className="hidden items-center lg:flex">
          {NAV_LINKS.map((link) => (
            <PublicNavLink
              key={link.href}
              href={link.href}
              className="px-4 py-2 text-[0.72rem] font-medium uppercase tracking-[0.16em] text-[hsl(var(--site-dark-foreground)/0.55)] transition-colors hover:text-[hsl(var(--site-dark-foreground))]"
            >
              {link.label}
            </PublicNavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <PublicNavLink
            href="/triagem"
            className={cn(
              buttonVariants({ variant: "premium", size: "sm" }),
              "hidden rounded-none px-5 uppercase tracking-[0.12em] sm:inline-flex"
            )}
          >
            Consulta
          </PublicNavLink>
          <PublicNavLink
            href="/login"
            className="hidden text-[0.72rem] font-medium uppercase tracking-[0.14em] text-[hsl(var(--site-dark-foreground)/0.45)] transition-colors hover:text-gold md:inline-flex"
          >
            Entrar
          </PublicNavLink>

          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center border border-white/10 text-[hsl(var(--site-dark-foreground))] lg:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      <div
        className={cn(
          "overflow-hidden border-t border-white/[0.06] bg-[hsl(var(--site-dark))] transition-all duration-300 lg:hidden",
          mobileOpen ? "max-h-[28rem] opacity-100" : "max-h-0 opacity-0 border-t-0"
        )}
      >
        <nav className="ds-container flex flex-col gap-1 py-4">
          {NAV_LINKS.map((link) => (
            <PublicNavLink
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="px-3 py-3 text-sm font-medium uppercase tracking-[0.12em] text-[hsl(var(--site-dark-foreground)/0.65)] transition-colors hover:text-gold"
            >
              {link.label}
            </PublicNavLink>
          ))}
          <div className="mt-3 flex flex-col gap-2 border-t border-white/[0.06] pt-4">
            <Button asChild className="rounded-none uppercase tracking-[0.1em]">
              <PublicNavLink href="/triagem" onClick={() => setMobileOpen(false)}>
                Consulta inicial
              </PublicNavLink>
            </Button>
            <Button
              asChild
              variant="outline"
              className="rounded-none border-white/15 bg-transparent text-[hsl(var(--site-dark-foreground))] hover:bg-white/5"
            >
              <PublicNavLink href="/consulta" onClick={() => setMobileOpen(false)}>
                Consultar andamento
              </PublicNavLink>
            </Button>
          </div>
        </nav>
      </div>
    </header>
  );
}
