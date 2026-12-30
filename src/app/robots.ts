import type { MetadataRoute } from "next";
import { OFFICIAL_SITE_URL } from "@/lib/seo/site-url";

/** Rotas que nao devem ser rastreadas (painel, auth, APIs). */
const PRIVATE_DISALLOW = [
  "/dashboard/",
  "/portal/",
  "/login",
  "/api/",
  "/triagem/sucesso",
] as const;

/**
 * Crawlers de IA com politica alinhada ao User-agent *:
 * permitir conteudo publico institucional; bloquear area logada e APIs.
 * Googlebot (busca tradicional e AI Overviews) continua regido por *.
 * Google-Extended: sinal opcional para ecossistema Gemini/Extended; permitido aqui
 * para descoberta publica, sem liberar areas privadas.
 */
const AI_DISCOVERY_CRAWLERS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "anthropic-ai",
  "PerplexityBot",
  "Google-Extended",
  "Bytespider",
] as const;

function publicSiteRule(userAgent: string): MetadataRoute.Robots["rules"][number] {
  return {
    userAgent,
    allow: "/",
    disallow: [...PRIVATE_DISALLOW],
  };
}

export default function robots(): MetadataRoute.Robots {
  const base = OFFICIAL_SITE_URL;

  return {
    rules: [
      publicSiteRule("*"),
      ...AI_DISCOVERY_CRAWLERS.map((ua) => publicSiteRule(ua)),
    ],
    sitemap: `${base}/sitemap.xml`,
    host: base,
  };
}