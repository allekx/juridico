import { BioLinkPage } from "@/components/modules/site/bio/bio-link-page";
import { OFFICE_INFO } from "@/constants/office-info";
import { LOCAL_SEO_KEYWORDS } from "@/lib/seo/local";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata({
  title: "Gurgel Advogados | Links Oficiais",
  description:
    "Acesse os canais oficiais do Gurgel Advogados, conheça nosso trabalho, encontre nossa localização e agende uma consulta.",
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
  return <BioLinkPage />;
}
