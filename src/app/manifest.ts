import type { MetadataRoute } from "next";
import { BRAND } from "@/constants/brand";
import { OFFICE_INFO } from "@/constants/home-content";
import { SEO_DEFAULTS } from "@/constants/seo";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SEO_DEFAULTS.siteName,
    short_name: OFFICE_INFO.name,
    description: SEO_DEFAULTS.defaultDescription,
    start_url: "/",
    display: "standalone",
    lang: "pt-BR",
    background_color: BRAND.colors.crema,
    theme_color: BRAND.colors.regalBlue,
    icons: [
      {
        src: BRAND.assets.favicon192,
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: BRAND.assets.favicon512,
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
    ],
  };
}