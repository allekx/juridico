import type { Metadata } from "next";
import Link from "next/link";
import { hasPermission } from "@/lib/auth/permissions";
import { withPermission } from "@/lib/auth/guards";
import { ADMIN_SETTINGS_SECTIONS } from "@/constants/admin-settings";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Configuracoes | Administracao",
};

export default async function AdminConfiguracoesHubPage() {
  const user = await withPermission("admin:read");

  const sections = ADMIN_SETTINGS_SECTIONS.filter((section) =>
    hasPermission(user.role, section.permission)
  );

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {sections.map((section) => (
        <Card key={section.href} variant="interactive" className="h-full">
          <CardHeader>
            <CardTitle className="text-base">{section.title}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted-foreground">{section.description}</p>
            <Button asChild variant="outline" size="sm">
              <Link href={section.href}>Abrir</Link>
            </Button>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}