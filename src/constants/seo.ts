import { OFFICE_INFO } from "@/constants/home-content";

export const SEO_DEFAULTS = {
  siteName: OFFICE_INFO.name,
  tagline: OFFICE_INFO.tagline,
  defaultTitle: `${OFFICE_INFO.name} | Escritório de Advocacia em Manaus`,
  defaultDescription:
    "Site oficial do Gurgel Advogados, escritório de advocacia em Manaus/AM (Petrópolis). Atuação em Direito Trabalhista, Previdenciário, Família, Consumidor, Empresarial, Imobiliário, Tributário e Criminal.",
  locale: "pt_BR" as const,
  language: "pt-BR",
  defaultOgImage: "/og-default.svg",
  defaultKeywords: [
    "gurgel advogados",
    "advogados manaus",
    "advogado manaus",
    "escritório de advocacia manaus",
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
