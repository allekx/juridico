import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowLeft } from "lucide-react";
import { withPermission } from "@/lib/auth/guards";
import { getPopCategory, isPopAreaSlug } from "@/lib/pops/catalog";
import { listProceduresForArea } from "@/lib/pops/db/catalog-queries";
import { filterAndSortPopProcedures } from "@/lib/pops/filter-procedures";
import {
  getPopInProgressCountsByArea,
  getUserPopFavoriteKeys,
  popFavoriteKey,
} from "@/lib/pops/queries";
import { POP_CATEGORY_THEME } from "@/constants/pops/category-theme";
import { PopAreaFilters } from "@/components/modules/pops/pop-area-filters";
import { PopProcedureCard } from "@/components/modules/pops/pop-procedure-card";
import { PageHeader } from "@/components/ui/typography";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { PopAreaSlug } from "@/types/pops";

interface PageProps {
  params: Promise<{ area: string }>;
  searchParams: Promise<{ q?: string; favoritos?: string; sort?: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { area } = await params;
  if (!isPopAreaSlug(area)) {
    return { title: "POPs" };
  }
  const category = getPopCategory(area);
  return { title: category ? `${category.title} | POPs` : "POPs" };
}

export default async function PopsAreaPage({ params, searchParams }: PageProps) {
  const user = await withPermission("pops:read");
  const { area } = await params;

  if (!isPopAreaSlug(area)) {
    notFound();
  }

  const areaSlug = area as PopAreaSlug;
  const category = getPopCategory(areaSlug);
  if (!category) {
    notFound();
  }

  const sp = await searchParams;
  const query = sp.q?.trim();
  const onlyFavorites = sp.favoritos === "1";
  const sort = sp.sort ?? "nome";

  const [favoriteKeys, inProgressByArea, dbProcedures] = await Promise.all([
    getUserPopFavoriteKeys(user.officeId, user.id),
    getPopInProgressCountsByArea(user.officeId),
    listProceduresForArea(user.officeId, areaSlug),
  ]);

  const procedures = filterAndSortPopProcedures(dbProcedures, {
    areaSlug,
    query,
    onlyFavorites,
    favoriteKeys,
    sort,
  });

  const theme = POP_CATEGORY_THEME[areaSlug];
  const Icon = theme.icon;
  const inProgress = inProgressByArea[areaSlug];

  const emptyMessage = onlyFavorites
    ? "Nenhum procedimento favorito nesta \u00e1rea."
    : query
      ? "Nenhum procedimento encontrado para esta busca."
      : "Nenhum procedimento dispon\u00edvel.";

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-2">
        <Button variant="ghost" size="sm" asChild>
          <Link href="/dashboard/pops">
            <ArrowLeft className="h-4 w-4" />
            Central de POPs
          </Link>
        </Button>
      </div>

      <PageHeader title={category.title}>
        <div className="flex flex-wrap items-center gap-2">
          <div
            className={cn(
              "flex h-10 w-10 items-center justify-center rounded-lg",
              theme.iconWrap
            )}
          >
            <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden />
          </div>
          <Badge variant="secondary" className={cn("font-normal", theme.badge)}>
            {category.procedures.length} procedimentos
          </Badge>
          {inProgress > 0 ? (
            <Badge variant="outline">{inProgress} em andamento</Badge>
          ) : null}
        </div>
      </PageHeader>

      <p className="max-w-2xl text-sm text-muted-foreground">{category.description}</p>

      <Suspense fallback={null}>
        <PopAreaFilters
          areaSlug={areaSlug}
          defaultQuery={query ?? ""}
          onlyFavorites={onlyFavorites}
          sort={sort}
        />
      </Suspense>

      {procedures.length === 0 ? (
        <p className="py-16 text-center text-muted-foreground">{emptyMessage}</p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {procedures.map((procedure) => (
            <PopProcedureCard
              key={procedure.slug}
              areaSlug={areaSlug}
              procedure={procedure}
              initialFavorited={favoriteKeys.has(
                popFavoriteKey(areaSlug, procedure.slug)
              )}
            />
          ))}
        </div>
      )}
    </div>
  );
}