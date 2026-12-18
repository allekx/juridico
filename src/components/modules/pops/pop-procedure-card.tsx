"use client";

import { useState, useTransition } from "react";
import { Clock, GitBranch, Loader2, Play, Star } from "lucide-react";
import { togglePopFavoriteAction, startPopSessionAction } from "@/actions/pops";
import { POP_CATEGORY_THEME } from "@/constants/pops/category-theme";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { PopAreaSlug, PopProcedureDefinition } from "@/types/pops";

interface PopProcedureCardProps {
  areaSlug: PopAreaSlug;
  procedure: PopProcedureDefinition;
  initialFavorited: boolean;
}

export function PopProcedureCard({
  areaSlug,
  procedure,
  initialFavorited,
}: PopProcedureCardProps) {
  const theme = POP_CATEGORY_THEME[areaSlug];
  const [favorited, setFavorited] = useState(initialFavorited);
  const [favoritePending, startFavorite] = useTransition();
  const [startPending, startSession] = useTransition();

  function handleFavorite() {
    startFavorite(async () => {
      const prev = favorited;
      setFavorited(!prev);
      const result = await togglePopFavoriteAction(areaSlug, procedure.slug);
      if (result.error) {
        setFavorited(prev);
      } else {
        setFavorited(result.favorited);
      }
    });
  }

  function handleStart() {
    startSession(async () => {
      await startPopSessionAction(areaSlug, procedure.slug);
    });
  }

  return (
    <Card
      className={cn(
        "flex h-full flex-col border border-border/80",
        theme.hoverBorder
      )}
    >
      <CardContent className="flex flex-1 flex-col gap-4 p-5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-base font-semibold leading-snug">{procedure.title}</h3>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="h-8 w-8 shrink-0"
            aria-label={favorited ? "Remover dos favoritos" : "Favoritar"}
            disabled={favoritePending}
            onClick={handleFavorite}
          >
            <Star
              className={cn(
                "h-4 w-4",
                favorited ? "fill-amber-400 text-amber-500" : "text-muted-foreground"
              )}
            />
          </Button>
        </div>

        <p className="flex-1 text-sm text-muted-foreground">{procedure.description}</p>

        <div className="flex flex-wrap gap-3 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1">
            <GitBranch className="h-3.5 w-3.5" aria-hidden />
            {procedure.stepCount} etapa{procedure.stepCount === 1 ? "" : "s"}
          </span>
          {procedure.estimatedMinutes != null ? (
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" aria-hidden />
              ~{procedure.estimatedMinutes} min
            </span>
          ) : null}
        </div>

        <Button
          type="button"
          className="w-full"
          onClick={handleStart}
          disabled={startPending}
        >
          {startPending ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Play className="h-4 w-4" />
          )}
          Iniciar atendimento
        </Button>
      </CardContent>
    </Card>
  );
}