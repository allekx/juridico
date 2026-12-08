"use client";

import { useCallback, useId, useLayoutEffect, useState } from "react";
import Link from "next/link";
import { Menu, Phone, X } from "lucide-react";
import { NAV_LINKS, OFFICE_INFO } from "@/constants/office-info";
import { OfficeLogo } from "@/components/layout/public/office-logo";
import { PublicConsultaMenu } from "@/components/layout/public/public-consulta-menu";
import { PublicNavLink } from "@/components/layout/public/public-nav-link";
import { useOverlayMenu } from "@/hooks/use-overlay-menu";
import { cn } from "@/lib/utils";

const SCROLL_COMPACT_ON = 18;
const SCROLL_COMPACT_OFF = 6;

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
      className="block px-3 py-3 text-sm font-medium uppercase tracking-[0.12em] text-muted-foreground transition-colors hover:text-primary"
    >
      {children}
    </Link>
  );
}

export function PublicHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [compact, setCompact] = useState(false);
  const menuId = useId();

  const closeMenu = useCallback(() => setMobileOpen(false), []);
  const toggleMenu = useCallback(() => setMobileOpen((open) => !open), []);

  useOverlayMenu(mobileOpen, closeMenu);

  useLayoutEffect(() => {
    let frame = 0;

    const resolveCompact = (y: number, wasCompact: boolean) =>
      wasCompact ? y > SCROLL_COMPACT_OFF : y > SCROLL_COMPACT_ON;

    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const y = window.scrollY;
        setCompact((prev) => {
          const next = resolveCompact(y, prev);
          return next === prev ? prev : next;
        });
      });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <>
      {/* Reserva o espaço da faixa informativa no topo (desktop), sem participar do sticky. */}
      <div className="hidden h-10 shrink-0 md:block" aria-hidden />

      <header
        className={cn(
          "site-header-shell",
          compact ? "site-header-shell--compact" : "site-header-shell--rest"
        )}
      >
        <div
          className={cn(
            "site-header-info",
            compact && "site-header-info--hidden"
          )}
          aria-hidden={compact}
        >
          <div className="ds-container flex h-10 items-center justify-between">
            <p className="text-[0.68rem] uppercase tracking-[0.18em] text-muted-foreground">
              {OFFICE_INFO.hours}
            </p>
            <a
              href={`tel:${OFFICE_INFO.phone.replace(/\D/g, "")}`}
              tabIndex={compact ? -1 : undefined}
              className="inline-flex items-center gap-2 text-[0.68rem] font-medium uppercase tracking-[0.14em] text-primary transition-opacity hover:text-gold"
            >
              <Phone className="h-3 w-3" strokeWidth={1.5} />
              {OFFICE_INFO.phone}
            </a>
          </div>
        </div>

        <div className="ds-container flex h-20 items-center justify-between">
          <OfficeLogo prominence="header" />

          <nav className="hidden items-center lg:flex" aria-label="Principal">
            {NAV_LINKS.map((link) => (
              <PublicNavLink
                key={link.href}
                href={link.href}
                className="px-4 py-2 text-[0.72rem] font-medium uppercase tracking-[0.16em] text-muted-foreground transition-colors hover:text-primary"
              >
                {link.label}
              </PublicNavLink>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <PublicConsultaMenu className="hidden sm:block" surface="light" />

            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center border border-border text-primary lg:hidden"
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

        <button
          type="button"
          aria-label="Fechar menu"
          className={cn(
            "fixed inset-0 z-40 bg-black/40 transition-opacity duration-200 lg:hidden",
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
            "fixed inset-x-0 top-20 z-50 max-h-[calc(100dvh-5rem)] overflow-y-auto overscroll-contain border-t border-border bg-white transition-[opacity,transform] duration-200 ease-out will-change-transform lg:hidden",
            mobileOpen
              ? "pointer-events-auto translate-y-0 opacity-100"
              : "pointer-events-none -translate-y-1 opacity-0"
          )}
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
            <div className="mt-3 border-t border-border pt-2">
              <PublicConsultaMenu
                variant="stacked"
                surface="light"
                onNavigate={closeMenu}
              />
            </div>
          </nav>
        </div>
      </header>
    </>
  );
}