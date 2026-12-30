import { BioLinkPage } from "@/components/modules/site/bio/bio-link-page";
import { JsonLd } from "@/components/seo/json-ld";
import { OFFICE_INFO } from "@/constants/office-info";
import {
  HOME_BREADCRUMB,
  LOCAL_SEO_KEYWORDS,
} from "@/lib/seo/local";
import {
  buildBreadcrumbSchema,
  buildWebPageSchema,
} from "@/lib/seo/json-ld";
import { buildMetadata } from "@/lib/seo/metadata";

const BIO_DESCRIPTION =
  "Acesse os canais oficiais do Gurgel Advogados, conheça nosso trabalho, encontre nossa localização e agende uma consulta.";

export const metadata = buildMetadata({
  title: "Gurgel Advogados | Links Oficiais",
  description: BIO_DESCRIPTION,
  path: "/bio",
  keywords: [
    ...LOCAL_SEO_KEYWORDS,
    "link na bio",
    "whatsapp gurgel advogados",
    "agendar consulta advocacia manaus",
  ],
  absoluteTitle: true,
  imageAlt: OFFICE_INFO.name,
});

export default function BioPage() {
  return (
    <>
      <JsonLd
        data={[
          buildWebPageSchema({
            title: "Links oficiais",
            description: BIO_DESCRIPTION,
            path: "/bio",
          }),
          buildBreadcrumbSchema([
            HOME_BREADCRUMB,
            { name: "Links oficiais", path: "/bio" },
          ]),
        ]}
      />
      <BioLinkPage />
    </>
  );
}
