import { useEffect } from "react";

export const SITE_URL = "https://www.trinetraengineering.com";

function setMeta(attr, key, content) {
  if (!content) return;
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function setCanonical(href) {
  let el = document.head.querySelector('link[rel="canonical"]');
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", "canonical");
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

/**
 * Sets per-route title, description, keywords, canonical, Open Graph tags
 * and an optional JSON-LD block (removed when the route unmounts).
 */
export function useSeo({ title, description, keywords, path = "/", jsonLd }) {
  const ld = jsonLd ? JSON.stringify(jsonLd) : null;
  const kw = Array.isArray(keywords) ? keywords.join(", ") : keywords;

  useEffect(() => {
    const url = `${SITE_URL}${path}`;
    if (title) document.title = title;
    setMeta("name", "description", description);
    setMeta("name", "keywords", kw);
    setMeta("property", "og:title", title);
    setMeta("property", "og:description", description);
    setMeta("property", "og:url", url);
    setCanonical(url);

    if (!ld) return;
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.dataset.route = "true";
    script.textContent = ld;
    document.head.appendChild(script);
    return () => script.remove();
  }, [title, description, kw, path, ld]);
}
