/** Domínio oficial indexável — sitemap, canonical e Open Graph. */
/** Host canônico após redirect do domínio raiz → www na Vercel. */
export const OFFICIAL_SITE_URL = "https://www.gurgeladvogados.com";

const LOCAL_FALLBACK = "http://localhost:3000";

function stripTrailingSlash(url: string) {
  return url.replace(/\/$/, "");
}

function withProtocol(url: string) {
  if (/^https?:\/\//i.test(url)) return url;
  return `https://${url}`;
}

function hostnameOf(url: string) {
  try {
    return new URL(url).hostname;
  } catch {
    return "";
  }
}

function isLocalHost(hostname: string) {
  return hostname === "localhost" || hostname === "127.0.0.1";
}

function isEphemeralVercelHost(hostname: string) {
  return hostname.endsWith(".vercel.app");
}

const OFFICIAL_HOST_APEX = "gurgeladvogados.com";

/** Alinha canonical ao host servido pela Vercel (www). */
function preferCanonicalOfficialHost(url: string) {
  const hostname = hostnameOf(url);
  if (hostname === OFFICIAL_HOST_APEX) {
    return url.replace(
      `https://${OFFICIAL_HOST_APEX}`,
      OFFICIAL_SITE_URL.replace(/\/$/, "")
    );
  }
  return url;
}

function normalizePublicUrl(raw: string) {
  let url = stripTrailingSlash(withProtocol(raw.trim()));
  const hostname = hostnameOf(url);

  if (!isLocalHost(hostname) && url.startsWith("http://")) {
    url = `https://${url.slice("http://".length)}`;
  }

  return url;
}

/** Rejeita placeholders e URLs que quebram `new URL()` no metadata do Next. */
function isUsablePublicSiteUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    const host = parsed.hostname;
    if (!host || host.includes("[") || host.includes("]")) return false;
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

/**
 * URL canônica pública.
 * Em produção nunca usa host `*.vercel.app` (causa "URL não permitido" no Search Console).
 */
export function getSiteUrl(): string {
  const fromEnv = process.env.NEXT_PUBLIC_APP_URL?.trim();

  if (fromEnv) {
    const normalized = normalizePublicUrl(fromEnv);
    if (isUsablePublicSiteUrl(normalized)) {
      const hostname = hostnameOf(normalized);

      if (isLocalHost(hostname)) {
        return normalized;
      }

      if (!isEphemeralVercelHost(hostname)) {
        return preferCanonicalOfficialHost(normalized);
      }
    }
  }

  if (process.env.NODE_ENV !== "production") {
    return LOCAL_FALLBACK;
  }

  return OFFICIAL_SITE_URL;
}

export function absoluteUrl(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${getSiteUrl()}${normalized}`;
}
