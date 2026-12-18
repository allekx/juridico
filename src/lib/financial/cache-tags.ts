import { revalidateTag } from "next/cache";

export function financialDashboardTag(officeId: string): string {
  return `financial-${officeId}`;
}

export function revalidateFinancialCaches(officeId: string): void {
  revalidateTag(financialDashboardTag(officeId));
}