import { OFFICE_INFO } from "@/constants/office-info";

/** Palavras-chave locais reutilizadas em páginas públicas. */
export const LOCAL_SEO_KEYWORDS = [
  "gurgel advogados",
  "advogados manaus",
  "advogado manaus",
  "escritório de advocacia manaus",
  "advogado amazonas",
] as const;

/** Primeiro item de breadcrumb — associa a home à marca. */
export const HOME_BREADCRUMB = {
  name: OFFICE_INFO.name,
  path: "/",
} as const;

export function practiceAreaPageTitle(areaTitle: string) {
  return `${areaTitle} em Manaus`;
}

export function practiceAreaKeywords(shortTitle: string) {
  const area = shortTitle.toLowerCase();
  return [
    shortTitle,
    `advogado ${area} manaus`,
    `advogado ${area}`,
    ...LOCAL_SEO_KEYWORDS,
    "consulta jurídica",
  ];
}

/** Garante menção a Manaus em descriptions de área sem duplicar texto. */
export function localMetaDescription(base: string): string {
  if (/manaus|amazonas/i.test(base)) {
    return base;
  }
  return `${base} Atendimento em Manaus/AM pelo ${OFFICE_INFO.name}.`;
}