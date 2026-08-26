"use client";

import Link from "next/link";
import { NavLinkPendingTracker } from "@/components/shared/navigation/nav-progress";
import { cn } from "@/lib/utils";

interface PublicNavLinkProps {
  href: string;
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

export function PublicNavLink({
  href,
  children,
  className,
  onClick,
}: PublicNavLinkProps) {
  return (
    <Link
      href={href}
      prefetch={false}
      onClick={onClick}
      className={cn(className)}
    >
      <NavLinkPendingTracker />
      {children}
    </Link>
  );
}
