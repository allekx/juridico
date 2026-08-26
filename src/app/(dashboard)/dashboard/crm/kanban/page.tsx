import type { Metadata } from "next";
import { withPermission } from "@/lib/auth/guards";
import { hasPermission } from "@/lib/auth/permissions";
import { getCrmKanbanLeads } from "@/lib/crm/queries";
import { PageHeader } from "@/components/ui/typography";
import { LeadsKanban } from "@/components/modules/crm/kanban-board";

export const metadata: Metadata = {
  title: "CRM | Kanban de Leads",
};

export default async function CrmKanbanPage() {
  const user = await withPermission("crm:read");
  const canWrite = hasPermission(user.role, "crm:write");
  const leadsBoard = await getCrmKanbanLeads(user.officeId);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Kanban de Leads"
        description="Funil comercial para acompanhamento de prospecção."
      />

      <LeadsKanban columns={leadsBoard} canWrite={canWrite} />
    </div>
  );
}
