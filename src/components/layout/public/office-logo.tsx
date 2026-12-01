"use client";

import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { BRAND } from "@/constants/brand";
import { OFFICE_INFO } from "@/constants/office-info";
import { NavLinkPendingTracker } from "@/components/shared/navigation/nav-progress";

interface OfficeLogoProps {
  className?: string;
  /** Barra principal: maior; padrão: mediana (ex. rodapé). */
  prominence?: "header" | "default";
  /** Crema — contraste em fundos Regal Blue (ex. rodapé). */
  onDark?: boolean;
}

export function OfficeLogo({
  className,
  prominence = "default",
  onDark = false,
}: OfficeLogoProps) {
  return (
    <Link
      href="/"
      prefetch={false}
      aria-label={`${OFFICE_INFO.name} — página inicial`}
      className={cn(
        "group inline-flex items-center transition-opacity hover:opacity-90",
        className
      )}
    >
      <NavLinkPendingTracker />
      <Image
        src={BRAND.assets.logo}
        alt={`${OFFICE_INFO.name}, escritório de advocacia em Manaus`}
        width={2078}
        height={757}
        priority={prominence === "header"}
        className={cn(
          "w-auto",
          onDark && "brand-logo-crema",
          prominence === "header"
            ? "h-14 sm:h-[3.75rem] lg:h-16"
            : "h-11 w-auto sm:h-12"
        )}
      />
    </Link>
  );
}