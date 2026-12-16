import { useEffect } from "react";

const SITE = "https://bsmarble.netlify.app";
const DEFAULT_DESC = "Premium marble at affordable prices. Granite, Ziarat White, Onyx & more delivered across Pakistan.";
const DEFAULT_IMAGE = `${SITE}/og-image.jpg`;

function setMeta(selector: string, attr: string, value: string) {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement("meta");
    const m = selector.match(/\[(name|property)="([^"]+)"\]/);
    if (m) el.setAttribute(m[1], m[2]);
    document.head.appendChild(el);
  }
  el.setAttribute(attr, value);
}

export interface PageMetaOptions {
  description?: string;
  path?: string;
  image?: string;
  type?: string;
  jsonLd?: Record<string, unknown> | null;
}

/** Per-route title + description + canonical + OG/Twitter + optional JSON-LD.
 *  Note: this runs client-side (SPA). Google renders JS so it helps indexing,
 *  but social crawlers that do not run JS still see index.html defaults. */
export function usePageMeta(title: string, options: PageMetaOptions = {}) {
  const { description = DEFAULT_DESC, path, image, type = "website", jsonLd } = options;
  const jsonLdKey = jsonLd ? JSON.stringify(jsonLd) : "";
  useEffect(() => {
    document.title = title;
    const url = SITE + (path ?? window.location.pathname);
    const img = image ? (image.startsWith("http") ? image : SITE + (image.startsWith("/") ? image : `/${image}`)) : DEFAULT_IMAGE;
    setMeta('meta[name="description"]', "content", description);
    setMeta('meta[property="og:title"]', "content", title);
    setMeta('meta[property="og:description"]', "content", description);
    setMeta('meta[property="og:url"]', "content", url);
    setMeta('meta[property="og:type"]', "content", type);
    setMeta('meta[property="og:image"]', "content", img);
    setMeta('meta[name="twitter:title"]', "content", title);
    setMeta('meta[name="twitter:description"]', "content", description);
    setMeta('meta[name="twitter:image"]', "content", img);
    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) { canonical = document.createElement("link"); canonical.rel = "canonical"; document.head.appendChild(canonical); }
    canonical.href = url;
    let script = document.getElementById("page-jsonld") as HTMLScriptElement | null;
    if (jsonLdKey) {
      if (!script) { script = document.createElement("script"); script.id = "page-jsonld"; script.type = "application/ld+json"; document.head.appendChild(script); }
      script.textContent = jsonLdKey;
    } else if (script) script.remove();
  }, [title, description, path, image, type, jsonLdKey]);
}

/** Back-compat: title-only pages still get description/canonical/OG synced. */
export function useDocumentTitle(title: string, options: PageMetaOptions = {}) {
  usePageMeta(title, options);
}
