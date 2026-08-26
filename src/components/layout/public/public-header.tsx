"use client";

import { useCallback, useId, useState } from "react";
import Link from "next/link";
import { Menu, Phone, X } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { NAV_LINKS, OFFICE_INFO } from "@/constants/office-info";
import { OfficeLogo } from "@/components/layout/public/office-logo";
import { PublicNavLink } from "@/components/layout/public/public-nav-link";
import { useOverlayMenu } from "@/hooks/use-overlay-menu";
import { cn } from "@/lib/utils";

const MOBILE_HEADER_HEIGHT = "4.5rem";

function MobileNavLink({
  href,
  children,
  onNavigate,
}: {
  href: string;
  children: React.ReactNode;
  onNavigate: () => void;
}) {
  return (
    <Link
      href={href}
      prefetch={false}
      onClick={onNavigate}
      className="block px-3 py-3 text-sm font-medium uppercase tracking-[0.12em] text-[hsl(var(--site-dark-foreground)/0.65)] transition-colors hover:text-gold"
    >
      {children}
    </Link>
  );
}

export function PublicHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuId = useId();

  const closeMenu = useCallback(() => setMobileOpen(false), []);
  const toggleMenu = useCallback(() => setMobileOpen((open) => !open), []);

  useOverlayMenu(mobileOpen, closeMenu);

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

        <nav className="hidden items-center lg:flex" aria-label="Principal">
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
            onClick={toggleMenu}
            aria-expanded={mobileOpen}
            aria-controls={menuId}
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

      {/* Overlay — não altera o layout da página */}
      <button
        type="button"
        aria-label="Fechar menu"
        className={cn(
          "fixed inset-0 z-40 bg-black/55 transition-opacity duration-200 lg:hidden",
          mobileOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        )}
        onClick={closeMenu}
        tabIndex={mobileOpen ? 0 : -1}
      />

      <div
        id={menuId}
        role="dialog"
        aria-modal="true"
        aria-hidden={!mobileOpen}
        className={cn(
          "fixed inset-x-0 z-50 overflow-y-auto overscroll-contain border-t border-white/[0.06] bg-[hsl(var(--site-dark))] transition-[opacity,transform] duration-200 ease-out will-change-transform lg:hidden",
          mobileOpen
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-1 opacity-0"
        )}
        style={{
          top: MOBILE_HEADER_HEIGHT,
          maxHeight: `calc(100dvh - ${MOBILE_HEADER_HEIGHT})`,
        }}
      >
        <nav
          className="ds-container flex flex-col gap-1 py-4"
          aria-label="Menu mobile"
        >
          {NAV_LINKS.map((link) => (
            <MobileNavLink
              key={link.href}
              href={link.href}
              onNavigate={closeMenu}
            >
              {link.label}
            </MobileNavLink>
          ))}
          <div className="mt-3 flex flex-col gap-2 border-t border-white/[0.06] pt-4">
            <Button asChild className="rounded-none uppercase tracking-[0.1em]">
              <Link href="/triagem" prefetch={false} onClick={closeMenu}>
                Consulta inicial
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              className="rounded-none border-white/15 bg-transparent text-[hsl(var(--site-dark-foreground))] hover:bg-white/5"
            >
              <Link href="/consulta" prefetch={false} onClick={closeMenu}>
                Consultar andamento
              </Link>
            </Button>
          </div>
        </nav>
      </div>
    </header>
  );
}
