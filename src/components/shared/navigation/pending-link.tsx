"use client";

import type { ComponentProps, ReactNode } from "react";
import Link from "next/link";
import { useLinkStatus } from "next/link";
import { Loader2 } from "lucide-react";
import { NavLinkPendingTracker } from "@/components/shared/navigation/nav-progress";
import { Button, type ButtonProps } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type PendingLinkProps = ComponentProps<typeof Link>;

export function PendingLink({ className, children, prefetch, ...props }: PendingLinkProps) {
  return (
    <Link
      {...props}
      prefetch={prefetch ?? false}
      className={cn("relative block", className)}
    >
      <PendingLinkFeedback />
      {children}
    </Link>
  );
}

function PendingLinkFeedback() {
  const { pending } = useLinkStatus();

  return (
    <>
      <NavLinkPendingTracker />
      {pending ? (
        <div
          className="absolute inset-0 z-10 flex items-center justify-center rounded-[inherit] bg-background/80 backdrop-blur-[1px]"
          aria-busy="true"
          aria-label="Carregando"
        >
          <Loader2 className="h-6 w-6 animate-spin text-primary" />
        </div>
      ) : null}
    </>
  );
}

export function PendingInlineLink({ className, children, ...props }: PendingLinkProps) {
  return (
    <Link
      {...props}
      prefetch={props.prefetch ?? false}
      className={cn(
        "inline-flex items-center gap-1.5 hover:text-primary hover:underline",
        className
      )}
    >
      <PendingInlineFeedback />
      {children}
    </Link>
  );
}

function PendingInlineFeedback() {
  const { pending } = useLinkStatus();

  return (
    <>
      <NavLinkPendingTracker />
      {pending ? (
        <Loader2 className="h-3.5 w-3.5 shrink-0 animate-spin text-primary" aria-hidden />
      ) : null}
    </>
  );
}

type PendingButtonLinkProps = {
  href: string;
  children: ReactNode;
} & Pick<ButtonProps, "variant" | "size" | "className" | "title">;

export function PendingButtonLink({
  href,
  children,
  variant,
  size,
  className,
  title,
}: PendingButtonLinkProps) {
  return (
    <Button asChild variant={variant} size={size} className={className} title={title}>
      <PendingLink href={href} className="inline-flex items-center gap-2">
        {children}
      </PendingLink>
    </Button>
  );
}