import { cn } from "@/lib/utils";
import { Overline, Heading, Lead } from "@/components/ui/typography";
import { CountUp } from "@/components/shared/motion";

interface SectionHeaderProps {
  overline?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
  dark?: boolean;
  number?: string;
}

export function SectionHeader({
  overline,
  title,
  description,
  align = "center",
  className,
  dark = false,
  number,
}: SectionHeaderProps) {
  const isLeft = align === "left";

  return (
    <div
      className={cn(
        "mb-14 md:mb-20",
        !isLeft && "mx-auto max-w-3xl text-center",
        isLeft && "max-w-xl",
        className
      )}
    >
      {(number || overline) && (
        <div
          className={cn(
            "mb-6 flex items-center gap-4",
            !isLeft && "justify-center"
          )}
        >
          {number && (
            <CountUp
              value={number}
              padLength={number.length === 2 ? 2 : undefined}
              className={cn(
                "font-display text-5xl font-light leading-none",
                dark ? "text-gold/30" : "text-gold/40"
              )}
            />
          )}
          {number && overline && (
            <span
              className={cn(
                "h-8 w-px",
                dark ? "bg-white/10" : "bg-border"
              )}
            />
          )}
          {overline && (
            <Overline className={cn(dark && "text-gold")}>{overline}</Overline>
          )}
        </div>
      )}

      <Heading
        className={cn(
          "text-balance font-medium md:text-4xl lg:text-[2.75rem] lg:leading-[1.15]",
          dark && "text-[hsl(var(--site-dark-foreground))]"
        )}
      >
        {title}
      </Heading>

      {description && (
        <Lead
          className={cn(
            "mt-6 text-base leading-[1.85] md:text-lg",
            !isLeft && "mx-auto max-w-2xl",
            dark
              ? "text-[hsl(var(--site-dark-foreground)/0.6)]"
              : "text-muted-foreground"
          )}
        >
          {description}
        </Lead>
      )}

      {!isLeft && <div className="site-gold-line mx-auto mt-8 max-w-xs" />}
    </div>
  );
}
