import type { Metadata } from "next";
import Link from "next/link";
import { Shield, Settings, ScrollText, Users } from "lucide-react";
import { ADMIN_ROLES } from "@/constants/roles";
import { withRole } from "@/lib/auth/guards";
import { PageHeader } from "@/components/ui/typography";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Administração",
};

const ADMIN_LINKS = [
  {
    href: "/dashboard/admin/usuarios",
    title: "Usuários",
    icon: Users,
  },
  {
    href: "/dashboard/admin/auditoria",
    title: "Auditoria",
    icon: ScrollText,
  },
  {
    href: "/dashboard/admin/lgpd",
    title: "Conformidade LGPD",
    icon: Shield,
  },
];

export default async function AdminPage() {
  await withRole(ADMIN_ROLES);

  return (
    <div className="space-y-8">
      <PageHeader title="Administração" />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {ADMIN_LINKS.map((item) => {
          const Icon = item.icon;
          return (
            <Link key={item.href} href={item.href}>
              <Card
                variant="elevated"
                className="h-full transition-colors hover:border-gold/40"
              >
                <CardHeader className="flex flex-row items-center gap-3">
                  <div className="rounded-lg bg-muted p-2 text-gold">
                    <Icon className="h-5 w-5" />
                  </div>
                  <CardTitle className="text-base font-sans font-medium">
                    {item.title}
                  </CardTitle>
                </CardHeader>
              </Card>
            </Link>
          );
        })}

        <Card variant="elevated" className="opacity-60">
          <CardHeader className="flex flex-row items-center gap-3">
            <div className="rounded-lg bg-muted p-2">
              <Settings className="h-5 w-5" />
            </div>
            <CardTitle className="text-base font-sans font-medium">
              Configurações
            </CardTitle>
          </CardHeader>
        </Card>
      </div>
    </div>
  );
}