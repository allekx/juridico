"use client";

import { useCallback, useEffect, useId, useState } from "react";
import Link from "next/link";
import { Menu, Phone, X } from "lucide-react";
import { NAV_LINKS, OFFICE_INFO } from "@/constants/office-info";
import { OfficeLogo } from "@/components/layout/public/office-logo";
import { PublicConsultaMenu } from "@/components/layout/public/public-consulta-menu";
import { PublicNavLink } from "@/components/layout/public/public-nav-link";
import { useOverlayMenu } from "@/hooks/use-overlay-menu";
import { cn } from "@/lib/utils";

const SCROLL_COMPACT_AT = 24;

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

  useEffect(() => {
    let ticking = false;
    let last = window.scrollY > SCROLL_COMPACT_AT;
    setCompact(last);

    const apply = () => {
      const next = window.scrollY > SCROLL_COMPACT_AT;
      if (next !== last) {
        last = next;
        setCompact(next);
      }
      ticking = false;
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(apply);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b backdrop-blur-md",
        "transition-[background-color,border-color] duration-200 ease-out motion-reduce:transition-none",
        compact
          ? "border-primary/[0.08] bg-[hsl(var(--background)/0.62)]"
          : "border-border/40 bg-[hsl(var(--background)/0.82)]"
      )}
    >
      <div
        className={cn(
          "hidden h-10 overflow-hidden border-b border-border/40 md:block",
          "transition-[height,opacity,border-color] duration-200 ease-out motion-reduce:transition-none",
          compact && "h-0 border-transparent opacity-0"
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
  );
}