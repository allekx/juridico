import type { MetadataRoute } from "next";
import { OFFICIAL_SITE_URL } from "@/lib/seo/site-url";

export default function robots(): MetadataRoute.Robots {
  const base = OFFICIAL_SITE_URL;

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/dashboard/",
          "/portal/",
          "/login",
          "/api/",
          "/triagem/sucesso",
        ],
      },
    ],
    sitemap: `${base}/sitemap.xml`,
    host: base,
  };
}
