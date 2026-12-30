import { JsonLd } from "@/components/seo/json-ld";
import {
  buildOrganizationSchema,
  buildWebSiteSchema,
} from "@/lib/seo/json-ld";

/** Entidade institucional e WebSite em todas as páginas que usam este componente. */
export function SiteSchema() {
  return (
    <JsonLd data={[buildOrganizationSchema(), buildWebSiteSchema()]} />
  );
}
