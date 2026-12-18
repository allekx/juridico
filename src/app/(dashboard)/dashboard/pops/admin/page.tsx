import Link from "next/link";
import { withPermission } from "@/lib/auth/guards";
import { ensureOfficePopCatalog } from "@/lib/pops/db/seed-catalog";
import { prisma } from "@/lib/prisma/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default async function PopsAdminHomePage() {
  const user = await withPermission("pops:edit_content");
  await ensureOfficePopCatalog(user.officeId);

  const [areas, pops, drafts, published] = await Promise.all([
    prisma.popArea.count({ where: { officeId: user.officeId, active: true } }),
    prisma.pop.count({
      where: { officeId: user.officeId, active: true, archivedAt: null },
    }),
    prisma.popVersion.count({
      where: { pop: { officeId: user.officeId }, reviewStatus: "DRAFT" },
    }),
    prisma.popVersion.count({
      where: { pop: { officeId: user.officeId }, reviewStatus: "PUBLISHED" },
    }),
  ]);

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Areas</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <p className="text-2xl font-semibold">{areas}</p>
          <Button size="sm" variant="outline" asChild>
            <Link href="/dashboard/pops/admin/areas">Gerenciar</Link>
          </Button>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Procedimentos</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <p className="text-2xl font-semibold">{pops}</p>
          <Button size="sm" variant="outline" asChild>
            <Link href="/dashboard/pops/admin/procedures">Listar</Link>
          </Button>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Rascunhos</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-2xl font-semibold">{drafts}</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Publicados</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-2xl font-semibold">{published}</p>
        </CardContent>
      </Card>
    </div>
  );
}