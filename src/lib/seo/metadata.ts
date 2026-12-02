import type { Metadata } from "next";
import { SEO_DEFAULTS } from "@/constants/seo";
import { BRAND } from "@/constants/brand";
import { absoluteUrl, getSiteUrl } from "@/lib/seo/site-url";

export interface BuildMetadataOptions {
  title: string;
  description: string;
  path?: string;
  ogType?: "website" | "article";
  image?: string | string[];
  imageAlt?: string;
  publishedTime?: string;
  modifiedTime?: string;
  authors?: string[];
  keywords?: string[];
  noIndex?: boolean;
  /** Evita o template `%s | Gurgel Advogados` (use na home). */
  absoluteTitle?: boolean;
}

function resolveImages(
  image: string | string[] | undefined,
  title: string
): { url: string; alt: string }[] {
  const sources = image
    ? Array.isArray(image)
      ? image
      : [image]
    : [SEO_DEFAULTS.defaultOgImage];

  return sources.map((src) => ({
    url: src.startsWith("http") ? src : absoluteUrl(src),
    alt: title,
  }));
}

export function buildMetadata(options: BuildMetadataOptions): Metadata {
  const {
    title,
    description,
    path = "/",
    ogType = "website",
    image,
    imageAlt,
    publishedTime,
    modifiedTime,
    authors,
    keywords,
    noIndex = false,
    absoluteTitle = false,
  } = options;

  const canonical = path.startsWith("/") ? path : `/${path}`;
  const url = absoluteUrl(canonical);
  const images = resolveImages(image, imageAlt ?? title);
  const resolvedTitle = absoluteTitle
    ? { absolute: title }
    : title;

  return {
    title: resolvedTitle,
    description,
    keywords,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: SEO_DEFAULTS.siteName,
      locale: SEO_DEFAULTS.locale,
      type: ogType,
      images,
      ...(ogType === "article" && {
        publishedTime,
        modifiedTime,
        authors,
      }),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: images.map((item) => item.url),
    },
    robots: noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
          },
        },
  };
}

export function buildRootMetadata(): Metadata {
  const icon48 = absoluteUrl(BRAND.assets.favicon48);
  const icon192 = absoluteUrl(BRAND.assets.favicon192);
  const icon512 = absoluteUrl(BRAND.assets.favicon512);

  return {
    metadataBase: new URL(getSiteUrl()),
    applicationName: SEO_DEFAULTS.siteName,
    title: {
      default: SEO_DEFAULTS.defaultTitle,
      template: `%s | ${SEO_DEFAULTS.siteName}`,
    },
    description: SEO_DEFAULTS.defaultDescription,
    keywords: [...SEO_DEFAULTS.defaultKeywords],
    authors: [{ name: SEO_DEFAULTS.siteName }],
    creator: SEO_DEFAULTS.siteName,
    publisher: SEO_DEFAULTS.siteName,
    icons: {
      icon: [
        { url: icon48, sizes: "48x48", type: "image/png" },
        { url: icon192, sizes: "192x192", type: "image/png" },
        { url: icon512, sizes: "512x512", type: "image/png" },
      ],
      apple: [{ url: absoluteUrl("/apple-icon.png"), sizes: "180x180", type: "image/png" }],
      shortcut: icon48,
    },
    formatDetection: {
      email: false,
      address: false,
      telephone: false,
    },
    openGraph: {
      type: "website",
      locale: SEO_DEFAULTS.locale,
      siteName: SEO_DEFAULTS.siteName,
      title: SEO_DEFAULTS.defaultTitle,
      description: SEO_DEFAULTS.defaultDescription,
      images: [
        {
          url: absoluteUrl(SEO_DEFAULTS.defaultOgImage),
          alt: SEO_DEFAULTS.siteName,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: SEO_DEFAULTS.defaultTitle,
      description: SEO_DEFAULTS.defaultDescription,
      images: [absoluteUrl(SEO_DEFAULTS.defaultOgImage)],
    },
    robots: {
      index: true,
      follow: true,
    },
    other: {
      "geo.region": SEO_DEFAULTS.geo.region,
      "geo.placename": SEO_DEFAULTS.geo.placename,
      "geo.position": SEO_DEFAULTS.geo.position,
      ICBM: SEO_DEFAULTS.geo.position.replace(";", ", "),
    },
  };
}
