import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { POP_CATEGORY_THEME } from "@/constants/pops/category-theme";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { PopAreaSlug } from "@/types/pops";

interface PopCategoryHubCardProps {
  slug: PopAreaSlug;
  title: string;
  description: string;
  procedureCount: number;
  inProgressCount: number;
}

export function PopCategoryHubCard({
  slug,
  title,
  description,
  procedureCount,
  inProgressCount,
}: PopCategoryHubCardProps) {
  const theme = POP_CATEGORY_THEME[slug];
  const Icon = theme.icon;

  return (
    <Link href={`/dashboard/pops/${slug}`} className="group block h-full">
      <Card
        variant="interactive"
        className={cn(
          "relative h-full overflow-hidden border border-border/80",
          theme.hoverBorder
        )}
      >
        <div
          className={cn("absolute left-0 top-0 h-1 w-full", theme.accentBar)}
          aria-hidden
        />
        <CardContent className="flex h-full flex-col gap-4 p-5 pt-6">
          <div className="flex items-start justify-between gap-3">
            <div
              className={cn(
                "flex h-11 w-11 shrink-0 items-center justify-center rounded-lg",
                theme.iconWrap
              )}
            >
              <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden />
            </div>
            <Badge variant="secondary" className={cn("shrink-0 font-normal", theme.badge)}>
              {procedureCount} procedimento{procedureCount === 1 ? "" : "s"}
            </Badge>
          </div>

          <div className="space-y-2">
            <h2 className="text-lg font-semibold leading-snug text-foreground group-hover:text-primary">
              {title}
            </h2>
            <p className="text-sm text-muted-foreground line-clamp-3">{description}</p>
          </div>

          <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-2 text-sm">
            <span className="text-muted-foreground">
              {inProgressCount > 0 ? (
                <span>
                  <strong className="font-medium text-foreground">
                    {inProgressCount}
                  </strong>{" "}
                  em andamento
                </span>
              ) : (
                "Nenhum atendimento em andamento"
              )}
            </span>
            <span className="inline-flex items-center gap-1 font-medium text-primary opacity-0 transition-opacity group-hover:opacity-100">
              Ver roteiros
              <ArrowRight className="h-4 w-4" />
            </span>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}