import { withPermission } from "@/lib/auth/guards";
import { listPopAreasForOffice } from "@/lib/pops/db/catalog-queries";
import { prisma } from "@/lib/prisma/client";
import { createPopAreaAction, createPopCategoryAction } from "@/actions/pops/admin/catalog";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

export default async function PopsAdminAreasPage() {
  const user = await withPermission("pops:edit_content");
  const areas = await listPopAreasForOffice(user.officeId);

  const categories = await prisma.popCategory.findMany({
    where: { officeId: user.officeId },
    orderBy: { sortOrder: "asc" },
    include: { area: true },
  });

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <section className="space-y-4">
        <h2 className="text-lg font-semibold">Areas cadastradas</h2>
        <ul className="space-y-3">
          {areas.map((area) => (
            <li key={area.id}>
              <Card>
                <CardContent className="space-y-1 p-4">
                  <p className="font-medium">{area.name}</p>
                  <p className="text-sm text-muted-foreground">{area.slug}</p>
                  <Badge variant={area.active ? "secondary" : "outline"}>
                    {area.active ? "Ativa" : "Inativa"}
                  </Badge>
                </CardContent>
              </Card>
            </li>
          ))}
        </ul>
      </section>

      <section className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Nova area</CardTitle>
          </CardHeader>
          <CardContent>
            <form action={createPopAreaAction} className="space-y-3">
              <Input name="slug" placeholder="slug (ex: tributario)" required />
              <Input name="name" placeholder="Nome exibido" required />
              <Textarea name="description" placeholder="Descricao opcional" />
              <Button type="submit">Criar area</Button>
            </form>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Nova categoria</CardTitle>
          </CardHeader>
          <CardContent>
            <form action={createPopCategoryAction} className="space-y-3">
              <select
                name="areaId"
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 text-sm"
                required
              >
                <option value="">Area...</option>
                {areas.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.name}
                  </option>
                ))}
              </select>
              <Input name="name" placeholder="Nome da categoria" required />
              <Textarea name="description" placeholder="Descricao opcional" />
              <Button type="submit">Criar categoria</Button>
            </form>
          </CardContent>
        </Card>

        <div className="space-y-2">
          <h3 className="text-sm font-medium text-muted-foreground">Categorias</h3>
          <ul className="space-y-2 text-sm">
            {categories.map((c) => (
              <li key={c.id}>
                {c.area.name} / {c.name}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}