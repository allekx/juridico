import Link from "next/link";
import { notFound } from "next/navigation";
import { withPermission } from "@/lib/auth/guards";
import { prisma } from "@/lib/prisma/client";
import {
  archivePopProcedureAction,
  duplicatePopVersionAction,
  publishPopVersionAction,
} from "@/actions/pops/admin/versions";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

interface PageProps {
  params: Promise<{ popId: string }>;
}

export default async function PopsAdminProcedurePage({ params }: PageProps) {
  const user = await withPermission("pops:edit_content");
  const { popId } = await params;

  const pop = await prisma.pop.findFirst({
    where: { id: popId, officeId: user.officeId },
    include: {
      category: { include: { area: true } },
      versions: { orderBy: { createdAt: "desc" } },
    },
  });

  if (!pop) notFound();

  return (
    <div className="space-y-6">
      <InputHeader pop={pop} />

      <div className="space-y-3">
        <h2 className="text-lg font-semibold">Versoes do roteiro</h2>
        <ul className="space-y-2">
          {pop.versions.map((v) => (
            <li key={v.id}>
              <Card>
                <CardContent className="flex flex-wrap items-center justify-between gap-3 p-4">
                  <div>
                    <p className="font-medium">v{v.version}</p>
                    <p className="text-sm text-muted-foreground">
                      {v.reviewStatus}
                      {v.publishedAt
                        ? ` - publicado em ${v.publishedAt.toLocaleDateString("pt-BR")}`
                        : ""}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="outline">{v.reviewStatus}</Badge>
                    <Button size="sm" variant="outline" asChild>
                      <Link href={`/dashboard/pops/admin/versions/${v.id}`}>
                        Editar roteiro
                      </Link>
                    </Button>
                    <form action={duplicatePopVersionAction.bind(null, v.id)}>
                      <Button size="sm" type="submit" variant="secondary">
                        Duplicar
                      </Button>
                    </form>
                    {v.reviewStatus !== "PUBLISHED" ? (
                      <form action={publishPopVersionAction.bind(null, v.id)}>
                        <Button size="sm" type="submit">
                          Publicar
                        </Button>
                      </form>
                    ) : null}
                  </div>
                </CardContent>
              </Card>
            </li>
          ))}
        </ul>
      </div>

      {pop.active && !pop.archivedAt ? (
        <form action={archivePopProcedureAction.bind(null, pop.id)}>
          <Button type="submit" variant="destructive" size="sm">
            Arquivar procedimento
          </Button>
        </form>
      ) : (
        <Badge variant="outline">Procedimento arquivado</Badge>
      )}
    </div>
  );
}

function InputHeader({
  pop,
}: {
  pop: {
    title: string;
    slug: string;
    description: string | null;
    category: { name: string; area: { name: string; slug: string } };
  };
}) {
  return (
    <header className="space-y-1">
      <h1 className="text-xl font-semibold">{pop.title}</h1>
      <p className="text-sm text-muted-foreground">
        {pop.category.area.name} ({pop.category.area.slug}) / {pop.slug}
      </p>
      {pop.description ? (
        <p className="text-sm text-muted-foreground">{pop.description}</p>
      ) : null}
    </header>
  );
}