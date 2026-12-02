import {
  HeroSection,
  DifferentialsSection,
  PracticeAreasSection,
  TeamSection,
  TestimonialsSection,
  CtaSection,
  FaqSection,
  ContactSection,
} from "@/components/modules/site/home";
import { JsonLd } from "@/components/seo/json-ld";
import { SEO_DEFAULTS } from "@/constants/seo";
import { FAQ_ITEMS, OFFICE_INFO } from "@/constants/home-content";
import { buildMetadata } from "@/lib/seo/metadata";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildWebPageSchema,
  buildWebSiteSchema,
} from "@/lib/seo/json-ld";
import { HOME_BREADCRUMB } from "@/lib/seo/local";

export const metadata = buildMetadata({
  title: SEO_DEFAULTS.defaultTitle,
  description: SEO_DEFAULTS.defaultDescription,
  path: "/",
  keywords: [...SEO_DEFAULTS.defaultKeywords],
  absoluteTitle: true,
  imageAlt: OFFICE_INFO.name,
});

export const revalidate = 3600;

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={[
          buildWebSiteSchema(),
          buildWebPageSchema({
            title: OFFICE_INFO.name,
            description: SEO_DEFAULTS.defaultDescription,
            path: "/",
          }),
          buildBreadcrumbSchema([HOME_BREADCRUMB]),
          buildFaqSchema(FAQ_ITEMS),
        ]}
      />
      <HeroSection />
      <DifferentialsSection />
      <PracticeAreasSection />
      <TeamSection />
      <TestimonialsSection />
      <CtaSection />
      <FaqSection />
      <ContactSection />
    </>
  );
}
