import { useEffect } from "react";

const BASE_URL = "https://marketindices.xyz";

export interface PageSeoOptions {
  title: string;
  description: string;
  canonicalPath: string;
  keywords?: string;
  ogType?: string;
}

function upsertMeta(attr: "name" | "property", key: string, content: string) {
  let el = document.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

/**
 * Synchronizes document title, meta description, canonical URL, Open Graph,
 * and Twitter tags across client-side SPA route transitions.
 */
export function usePageSeo({
  title,
  description,
  canonicalPath,
  keywords,
  ogType = "website",
}: PageSeoOptions): void {
  useEffect(() => {
    const normalizedPath = canonicalPath.startsWith("/")
      ? canonicalPath
      : `/${canonicalPath}`;
    const canonicalUrl = `${BASE_URL}${normalizedPath}`;

    document.title = title;
    upsertMeta("name", "description", description);
    upsertMeta("property", "og:type", ogType);
    upsertMeta("property", "og:title", title);
    upsertMeta("property", "og:description", description);
    upsertMeta("property", "og:url", canonicalUrl);
    upsertMeta("name", "twitter:title", title);
    upsertMeta("name", "twitter:description", description);
    upsertMeta("name", "twitter:url", canonicalUrl);

    if (keywords) {
      upsertMeta("name", "keywords", keywords);
    }

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", canonicalUrl);
  }, [title, description, canonicalPath, keywords, ogType]);
}
