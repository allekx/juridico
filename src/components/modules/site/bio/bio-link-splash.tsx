"use client";

import { cn } from "@/lib/utils";

interface BioLinkSplashBackdropProps {
  exiting?: boolean;
}

/** Fundo crema do carregamento; a logo vive em `.bio-brand` e sobe com FLIP. */
export function BioLinkSplashBackdrop({ exiting = false }: BioLinkSplashBackdropProps) {
  return (
    <div
      className={cn("bio-splash", exiting && "bio-splash--exit")}
      aria-hidden
    />
  );
}