export const SITE_URL = "https://xpplayer.site";
export const SITE_NAME = "XP Player";
export const SITE_CODE = "98653";
export const SITE_TAGLINE =
  "XP Player (Código 98653) — IPTV 4K 60fps sem travamentos com 35.000+ canais, filmes e séries";

export function absoluteUrl(path: string): string {
  if (path.startsWith("http")) return path;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

export function canonicalUrl(path: string): string {
  if (path.startsWith("http")) return path;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

export interface PageSeo {
  title: string;
  description: string;
  path: string;
  image?: string;
  ogType?: "website" | "article";
}

export function pageMeta({
  title,
  description,
  path,
  image = "/og-image.webp",
  ogType = "website",
}: PageSeo) {
  const url = absoluteUrl(path);
  const absImage = absoluteUrl(image);
  const meta: Array<Record<string, string>> = [
    { title },
    { name: "description", content: description },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:url", content: url },
    { property: "og:type", content: ogType },
    { property: "og:site_name", content: SITE_NAME },
    { property: "og:locale", content: "pt_BR" },
    { property: "og:image", content: absImage },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: absImage },
  ];
  return {
    meta,
    links: [{ rel: "canonical", href: canonicalUrl(path) }],
  };
}
