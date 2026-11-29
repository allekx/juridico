"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const CONSULTA_MENU_LINKS = [
  { label: "Consulta inicial", href: "/triagem" },
  { label: "Consultar andamento", href: "/consulta" },
] as const;

interface PublicConsultaMenuProps {
  className?: string;
  onNavigate?: () => void;
  /** Variante compacta para a barra do header (desktop). */
  variant?: "header" | "stacked";
  surface?: "light" | "dark";
}

export function PublicConsultaMenu({
  className,
  onNavigate,
  variant = "header",
  surface = "dark",
}: PublicConsultaMenuProps) {
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const isLight = surface === "light";

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") close();
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, close]);

  useEffect(() => {
    if (!open) return;
    function onPointerDown(event: MouseEvent) {
      if (!rootRef.current?.contains(event.target as Node)) close();
    }
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, [open, close]);

  if (variant === "stacked") {
    return (
      <div className={cn("flex flex-col gap-2", className)}>
        <p
          className={cn(
            "px-3 pt-1 text-[0.65rem] font-semibold uppercase tracking-[0.2em]",
            isLight ? "text-primary" : "text-gold"
          )}
        >
          Consulta
        </p>
        {CONSULTA_MENU_LINKS.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            prefetch={false}
            onClick={() => {
              close();
              onNavigate?.();
            }}
            className={cn(
              "block px-3 py-3 text-sm font-medium uppercase tracking-[0.12em] transition-colors",
              isLight
                ? "text-muted-foreground hover:text-primary"
                : "text-[hsl(var(--site-dark-foreground)/0.65)] hover:text-gold"
            )}
          >
            {item.label}
          </Link>
        ))}
      </div>
    );
  }

  return (
    <div ref={rootRef} className={cn("relative", className)}>
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="menu"
        aria-controls={menuId}
        onClick={() => setOpen((value) => !value)}
        className={cn(
          buttonVariants({
            variant: isLight ? "default" : "premium",
            size: "sm",
          }),
          "inline-flex rounded-none px-5 uppercase tracking-[0.12em]"
        )}
      >
        Consulta
        <ChevronDown
          className={cn(
            "ml-1.5 h-3.5 w-3.5 transition-transform",
            open && "rotate-180"
          )}
          strokeWidth={2}
        />
      </button>

      <div
        id={menuId}
        role="menu"
        aria-hidden={!open}
        className={cn(
          "absolute right-0 top-[calc(100%+0.35rem)] z-50 min-w-[15rem] py-1 shadow-lg transition-[opacity,transform]",
          isLight
            ? "border border-border bg-white"
            : "border border-white/10 bg-[hsl(var(--site-dark))]",
          open
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-1 opacity-0"
        )}
      >
        {CONSULTA_MENU_LINKS.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            prefetch={false}
            role="menuitem"
            onClick={() => {
              close();
              onNavigate?.();
            }}
            className={cn(
              "block px-4 py-2.5 text-[0.72rem] font-medium uppercase tracking-[0.1em] transition-colors",
              isLight
                ? "text-foreground hover:bg-muted hover:text-primary"
                : "text-[hsl(var(--site-dark-foreground)/0.75)] hover:bg-white/5 hover:text-[hsl(var(--site-dark-foreground))]"
            )}
          >
            {item.label}
          </Link>
        ))}
      </div>
    </div>
  );
}