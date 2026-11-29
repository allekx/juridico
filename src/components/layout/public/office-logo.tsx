"use client";

import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { BRAND } from "@/constants/brand";
import { OFFICE_INFO } from "@/constants/office-info";
import { NavLinkPendingTracker } from "@/components/shared/navigation/nav-progress";

interface OfficeLogoProps {
  className?: string;
}

export function OfficeLogo({ className }: OfficeLogoProps) {
  return (
    <Link
      href="/"
      prefetch={false}
      className={cn(
        "group inline-flex items-center transition-opacity hover:opacity-90",
        className
      )}
    >
      <NavLinkPendingTracker />
      <Image
        src={BRAND.assets.logo}
        alt={OFFICE_INFO.name}
        width={2078}
        height={757}
        priority
        className="h-11 w-auto sm:h-12"
      />
    </Link>
  );
}