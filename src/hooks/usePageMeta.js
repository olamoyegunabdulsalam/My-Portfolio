import { useEffect } from "react";
import { DEFAULT_DESCRIPTION, DEFAULT_IMAGE, SITE_URL, titleFor } from "../content/site.js";

const setMeta = (selector, create, value) => {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = create();
    document.head.appendChild(el);
  }
  el.setAttribute(el.tagName === "LINK" ? "href" : "content", value);
};
const metaTag = (attr, name) => () => {
  const m = document.createElement("meta");
  m.setAttribute(attr, name);
  return m;
};

/**
 * Per-page <title>, description, canonical and Open Graph tags.
 * (The build also writes these into static HTML for each page, which is what
 * search crawlers and link previews read first. This keeps them right while browsing.)
 */
export function usePageMeta(name, description, { path, image } = {}) {
  useEffect(() => {
    const title = titleFor(name);
    const desc = description || DEFAULT_DESCRIPTION;
    const url = SITE_URL + (path ?? window.location.pathname);
    const img = SITE_URL + (image || DEFAULT_IMAGE);
    document.title = title;
    setMeta('meta[name="description"]', metaTag("name", "description"), desc);
    setMeta('link[rel="canonical"]', () => Object.assign(document.createElement("link"), { rel: "canonical" }), url);
    setMeta('meta[property="og:title"]', metaTag("property", "og:title"), title);
    setMeta('meta[property="og:description"]', metaTag("property", "og:description"), desc);
    setMeta('meta[property="og:url"]', metaTag("property", "og:url"), url);
    setMeta('meta[property="og:image"]', metaTag("property", "og:image"), img);
    setMeta(
      'meta[name="twitter:card"]',
      metaTag("name", "twitter:card"),
      "summary_large_image"
    );

    setMeta(
      'meta[name="twitter:image"]',
      metaTag("name", "twitter:image"),
      img
    );
  }, [name, description, path, image]);
}
