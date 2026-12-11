
import { buildArticle } from "./parse.js";

export { getExcerpt } from "./parse.js";

const files = import.meta.glob("./articles/*.md", { query: "?raw", import: "default", eager: true });

export const ARTICLES = Object.entries(files)
  .map(([path, raw]) => buildArticle(raw, path))
  .sort((a, b) => a.order - b.order || a.slug.localeCompare(b.slug));

export const getArticle = (slug) => ARTICLES.find((a) => a.slug === slug);
export const hasContent = (a) => a.blocks.length > 0;
