import { JsonLd } from "@/components/seo/json-ld";
import { buildOrganizationSchema } from "@/lib/seo/json-ld";

/** Organization em todas as páginas públicas; WebSite fica só na home (orientação Google). */
export function SiteSchema() {
  return <JsonLd data={buildOrganizationSchema()} />;
}
