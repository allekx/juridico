"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface PopAreaFiltersProps {
  areaSlug: string;
  defaultQuery?: string;
  onlyFavorites?: boolean;
  sort?: string;
}

const SORT_OPTIONS = [
  { value: "nome", label: "Nome" },
  { value: "etapas", label: "Etapas" },
  { value: "tempo", label: "Tempo estimado" },
] as const;

export function PopAreaFilters({
  areaSlug,
  defaultQuery = "",
  onlyFavorites = false,
  sort = "nome",
}: PopAreaFiltersProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  function updateParams(patch: Record<string, string | null>) {
    const next = new URLSearchParams(searchParams.toString());
    for (const [key, value] of Object.entries(patch)) {
      if (value == null || value === "") {
        next.delete(key);
      } else {
        next.set(key, value);
      }
    }
    const qs = next.toString();
    router.push(
      qs ? `/dashboard/pops/${areaSlug}?${qs}` : `/dashboard/pops/${areaSlug}`
    );
  }

  return (
    <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
      <form
        className="relative max-w-md flex-1"
        onSubmit={(e) => {
          e.preventDefault();
          const fd = new FormData(e.currentTarget);
          updateParams({ q: (fd.get("q") as string) || null });
        }}
      >
        <Search
          className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
          aria-hidden
        />
        <Input
          name="q"
          defaultValue={defaultQuery}
          placeholder="Buscar procedimento..."
          className="pl-9"
          inputSize="sm"
        />
      </form>

      <div className="flex flex-wrap items-center gap-2">
        <span className="mr-1 hidden items-center gap-1 text-xs text-muted-foreground sm:inline-flex">
          <SlidersHorizontal className="h-3.5 w-3.5" />
          Filtros
        </span>

        <Button
          type="button"
          size="sm"
          variant={onlyFavorites ? "default" : "outline"}
          onClick={() =>
            updateParams({ favoritos: onlyFavorites ? null : "1" })
          }
        >
          Favoritos
        </Button>

        <select
          aria-label="Ordenar procedimentos"
          className={cn(
            "h-9 rounded-md border border-input bg-background px-3 text-sm",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          )}
          value={sort}
          onChange={(e) => updateParams({ sort: e.target.value })}
        >
          {SORT_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              Ordenar: {opt.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}