import { OFFICE_INFO, TEAM_MEMBERS } from "@/constants/home-content";
import { SEO_DEFAULTS } from "@/constants/seo";
import { BRAND } from "@/constants/brand";
import { getAllPracticeAreas } from "@/lib/practice-areas";
import type { BlogPostDetail } from "@/types/blog";
import type { PracticeAreaDetail } from "@/types/practice-area";
import { absoluteUrl } from "@/lib/seo/site-url";

export interface BreadcrumbItem {
  name: string;
  path: string;
}

/** LegalService + Organization no mesmo nó (`@type` duplo). */
export function organizationId() {
  return absoluteUrl("/#organization");
}

/** Alias documental: o serviço jurídico usa o mesmo `@id` que a organização. */
export function legalServiceId() {
  return organizationId();
}

export function websiteId() {
  return absoluteUrl("/#website");
}

export function logoId() {
  return absoluteUrl("/#logo");
}

function e164Phone() {
  return `+${OFFICE_INFO.whatsapp}`;
}

function buildAreaServed() {
  return [
    {
      "@type": "City",
      name: OFFICE_INFO.city,
      containedInPlace: {
        "@type": "State",
        name: "Amazonas",
        containedInPlace: {
          "@type": "Country",
          name: "Brasil",
        },
      },
    },
    { "@type": "Country", name: "Brasil" },
  ];
}

function personId(name: string) {
  const slug = name
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  return absoluteUrl(`/#${slug}`);
}

export function buildPersonSchema(member: (typeof TEAM_MEMBERS)[number]) {
  return {
    "@type": "Person",
    "@id": personId(member.name),
    name: member.name,
    jobTitle: member.role,
    description: member.specialty,
    worksFor: { "@id": organizationId() },
    hasCredential: {
      "@type": "EducationalOccupationalCredential",
      credentialCategory: "OAB",
      recognizedBy: {
        "@type": "Organization",
        name: "Ordem dos Advogados do Brasil, Seccional Amazonas",
      },
      identifier: member.oab,
    },
  };
}

export function buildOrganizationSchema() {
  const practiceAreas = getAllPracticeAreas();

  return {
    "@context": "https://schema.org",
    "@type": ["LegalService", "Organization"],
    "@id": organizationId(),
    name: OFFICE_INFO.name,
    legalName: OFFICE_INFO.name,
    description: SEO_DEFAULTS.defaultDescription,
    url: absoluteUrl("/"),
    logo: {
      "@type": "ImageObject",
      "@id": logoId(),
      url: absoluteUrl(BRAND.assets.logo),
      caption: OFFICE_INFO.name,
    },
    image: { "@id": logoId() },
    telephone: e164Phone(),
    email: OFFICE_INFO.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: OFFICE_INFO.streetAddress,
      addressLocality: OFFICE_INFO.city,
      addressRegion: OFFICE_INFO.state,
      postalCode: OFFICE_INFO.postalCode,
      addressCountry: "BR",
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "18:00",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: e164Phone(),
      email: OFFICE_INFO.email,
      contactType: "customer service",
      availableLanguage: ["Portuguese"],
      areaServed: "BR",
    },
    areaServed: buildAreaServed(),
    knowsAbout: practiceAreas.map((area) => area.title),
    employee: TEAM_MEMBERS.map(buildPersonSchema),
    sameAs: [OFFICE_INFO.instagramUrl],
  };
}

export function buildWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": websiteId(),
    name: OFFICE_INFO.name,
    alternateName: ["Gurgel Advogados Manaus", "gurgeladvogados.com"],
    url: absoluteUrl("/"),
    description: SEO_DEFAULTS.defaultDescription,
    publisher: { "@id": organizationId() },
    image: { "@id": logoId() },
    inLanguage: SEO_DEFAULTS.language,
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${absoluteUrl("/blog")}?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function buildFaqSchema(
  items: ReadonlyArray<{ question: string; answer: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function buildArticleSchema(post: BlogPostDetail, path: string) {
  const url = absoluteUrl(path);
  const teamAuthor = TEAM_MEMBERS.find(
    (member) => member.name === post.author.name
  );
  const coverImage = post.coverImageUrl
    ? post.coverImageUrl.startsWith("http")
      ? post.coverImageUrl
      : absoluteUrl(post.coverImageUrl)
    : absoluteUrl(SEO_DEFAULTS.defaultOgImage);

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.metaDescription || post.excerpt,
    image: [coverImage],
    ...(post.publishedAt && {
      datePublished: post.publishedAt.toISOString(),
    }),
    dateModified: post.updatedAt.toISOString(),
    author: teamAuthor
      ? { "@id": personId(teamAuthor.name) }
      : { "@type": "Person", name: post.author.name },
    publisher: { "@id": organizationId() },
    mainEntityOfPage: { "@type": "WebPage", "@id": `${url}#webpage` },
    isPartOf: { "@id": absoluteUrl("/blog#blog") },
    url,
    keywords: post.tags.map((tag) => tag.name).join(", "),
    articleSection: post.category?.name,
    inLanguage: SEO_DEFAULTS.language,
  };
}

export function buildBlogSchema(posts: { title: string; slug: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": absoluteUrl("/blog#blog"),
    name: `Blog Jurídico | ${OFFICE_INFO.name}`,
    description:
      "Artigos e orientações jurídicas do Gurgel Advogados sobre previdenciário, família, criminal e trabalhista.",
    url: absoluteUrl("/blog"),
    publisher: { "@id": organizationId() },
    inLanguage: SEO_DEFAULTS.language,
    blogPost: posts.slice(0, 10).map((post) => ({
      "@type": "BlogPosting",
      headline: post.title,
      url: absoluteUrl(`/blog/${post.slug}`),
    })),
  };
}

export function buildPracticeAreaSchema(area: PracticeAreaDetail) {
  const path = `/areas-de-atuacao/${area.slug}`;

  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": absoluteUrl(`${path}#service`),
    name: area.title,
    description: area.metaDescription,
    url: absoluteUrl(path),
    provider: { "@id": organizationId() },
    areaServed: buildAreaServed(),
    serviceType: area.shortTitle,
  };
}

export function buildPracticeAreaFaqSchema(area: PracticeAreaDetail) {
  if (area.faq.length === 0) return null;
  return buildFaqSchema(area.faq);
}

export function buildWebPageSchema(options: {
  title: string;
  description: string;
  path: string;
}) {
  const url = absoluteUrl(options.path);
  const isHome = options.path === "/";

  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": isHome ? absoluteUrl("/#webpage") : `${url}#webpage`,
    name: options.title,
    description: options.description,
    url,
    isPartOf: { "@id": websiteId() },
    about: { "@id": organizationId() },
    primaryImageOfPage: { "@id": logoId() },
    inLanguage: SEO_DEFAULTS.language,
    publisher: { "@id": organizationId() },
  };
}
