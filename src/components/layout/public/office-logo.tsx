"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";
import { OFFICE_INFO } from "@/constants/office-info";
import { NavLinkPendingTracker } from "@/components/shared/navigation/nav-progress";

interface OfficeLogoProps {
  variant?: "light" | "dark";
  showTagline?: boolean;
  className?: string;
}

export function OfficeLogo({
  variant = "dark",
  showTagline = true,
  className,
}: OfficeLogoProps) {
  const isLight = variant === "light";

  return (
    <Link
      href="/"
      prefetch={false}
      className={cn(
        "group flex items-center gap-3.5 transition-opacity hover:opacity-90",
        className
      )}
    >
      <NavLinkPendingTracker />
      <div className="relative flex h-10 w-10 shrink-0 items-center justify-center">
        <span
          className={cn(
            "absolute inset-0 border",
            isLight ? "border-gold/40" : "border-gold/50"
          )}
          aria-hidden
        />
        <span
          className={cn(
            "font-display text-lg font-medium leading-none",
            isLight ? "text-gold" : "text-primary"
          )}
        >
          E
        </span>
      </div>
      <div className="flex flex-col gap-1">
        <span
          className={cn(
            "font-display text-[1.3rem] font-medium leading-none tracking-[0.02em]",
            isLight ? "text-[hsl(var(--site-dark-foreground))]" : "text-primary"
          )}
        >
          {OFFICE_INFO.name}
        </span>
        {showTagline && (
          <span
            className={cn(
              "text-[0.62rem] uppercase tracking-[0.24em]",
              isLight
                ? "text-[hsl(var(--site-dark-foreground)/0.45)]"
                : "text-muted-foreground"
            )}
          >
            {OFFICE_INFO.tagline}
          </span>
        )}
      </div>
    </Link>
  );
}
