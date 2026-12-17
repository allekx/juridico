import type { Metadata } from "next";
import { ADMIN_ROLES } from "@/constants/roles";
import { withRole } from "@/lib/auth/guards";
import {
  getConsentHistory,
  getDeletionRequests,
  getLegalDocumentsList,
  getLgpdAdminStats,
} from "@/lib/lgpd/queries";
import { AdminLgpdPanel } from "@/components/modules/lgpd/admin-lgpd-panel";
import { PageHeader } from "@/components/ui/typography";

export const metadata: Metadata = {
  title: "LGPD | Administração",
};

export default async function AdminLgpdPage() {
  const user = await withRole(ADMIN_ROLES);

  const [stats, consents, deletions, documents] = await Promise.all([
    getLgpdAdminStats(user.officeId),
    getConsentHistory(user.officeId),
    getDeletionRequests(user.officeId),
    getLegalDocumentsList(user.officeId),
  ]);

  return (
    <div className="space-y-6">
      <PageHeader title="Conformidade LGPD" />

      <AdminLgpdPanel
        stats={stats}
        consents={consents}
        deletions={deletions}
        documents={documents}
      />
    </div>
  );
}
