/**
 * URL canônica do site. Em produção, força HTTPS quando o host não é local.
 * Fonte: NEXT_PUBLIC_APP_URL (obrigatória no deploy).
 */
export function getSiteUrl(): string {
  let url = (process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000").trim();
  url = url.replace(/\/$/, "");

  if (!/^https?:\/\//i.test(url)) {
    url = `https://${url}`;
  }

  const isLocal =
    /localhost|127\.0\.0\.1/i.test(url) || url.startsWith("http://localhost");

  if (!isLocal && url.startsWith("http://")) {
    url = `https://${url.slice("http://".length)}`;
  }

  return url;
}

export function absoluteUrl(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${getSiteUrl()}${normalized}`;
}
