import { OFFICE_INFO } from "@/constants/home-content";

export const SEO_DEFAULTS = {
  siteName: OFFICE_INFO.name,
  tagline: OFFICE_INFO.tagline,
  defaultTitle: `${OFFICE_INFO.name} | ${OFFICE_INFO.tagline}`,
  defaultDescription:
    "Gurgel Advogados, escritório de advocacia em Manaus/AM. Atuação em Direito Trabalhista, Empresarial, Família, Criminal, Tributário e mais. Consulta gratuita.",
  locale: "pt_BR" as const,
  language: "pt-BR",
  defaultOgImage: "/og-default.svg",
  defaultKeywords: [
    "gurgel advogados",
    "advogado manaus",
    "advogado amazonas",
    "escritório de advocacia",
    "advocacia estratégica",
    "consulta jurídica gratuita",
    "advogado trabalhista",
    "advogado empresarial",
    "advogado criminal",
    "direito de família",
    "advogado previdenciário",
    "advogado tributário",
  ],
  geo: {
    region: "BR-AM",
    placename: "Manaus",
    position: "-3.1190;-60.0217",
  },
} as const;
