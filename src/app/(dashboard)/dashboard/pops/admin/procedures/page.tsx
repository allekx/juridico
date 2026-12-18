import Link from "next/link";
import { withPermission } from "@/lib/auth/guards";
import { ensureOfficePopCatalog } from "@/lib/pops/db/seed-catalog";
import { prisma } from "@/lib/prisma/client";
import { createPopProcedureAction } from "@/actions/pops/admin/catalog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default async function PopsAdminProceduresPage() {
  const user = await withPermission("pops:edit_content");
  await ensureOfficePopCatalog(user.officeId);

  const [pops, categories] = await Promise.all([
    prisma.pop.findMany({
      where: { officeId: user.officeId },
      orderBy: { title: "asc" },
      include: {
        category: { include: { area: true } },
        versions: {
          orderBy: { createdAt: "desc" },
          take: 1,
        },
      },
    }),
    prisma.popCategory.findMany({
      where: { officeId: user.officeId, active: true },
      include: { area: true },
      orderBy: { name: "asc" },
    }),
  ]);

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
      <section className="space-y-3">
        <h2 className="text-lg font-semibold">Procedimentos</h2>
        <ul className="space-y-2">
          {pops.map((pop) => {
            const latest = pop.versions[0];
            return (
              <li key={pop.id}>
                <Card variant="interactive">
                  <CardContent className="flex flex-wrap items-center justify-between gap-2 p-4">
                    <div>
                      <p className="font-medium">{pop.title}</p>
                      <p className="text-sm text-muted-foreground">
                        {pop.category.area.name} / {pop.slug}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      {!pop.active || pop.archivedAt ? (
                        <Badge variant="outline">Arquivado</Badge>
                      ) : null}
                      {latest ? (
                        <Badge variant="secondary">{latest.reviewStatus}</Badge>
                      ) : null}
                      <Button size="sm" variant="outline" asChild>
                        <Link href={`/dashboard/pops/admin/procedures/${pop.id}`}>
                          Editar
                        </Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </li>
            );
          })}
        </ul>
      </section>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Novo procedimento</CardTitle>
        </CardHeader>
        <CardContent>
          <form action={createPopProcedureAction} className="space-y-3">
            <select
              name="categoryId"
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 text-sm"
              required
            >
              <option value="">Categoria...</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.area.name} - {c.name}
                </option>
              ))}
            </select>
            <Input name="slug" placeholder="slug-unico" required />
            <Input name="title" placeholder="Titulo" required />
            <Textarea name="description" placeholder="Descricao" />
            <Button type="submit" className="w-full">
              Criar
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}