// Runs after `vite build`. Writes a real HTML file for every page (and each article's
// full text) so Google and link previews get content, titles and structured data
// without having to run JavaScript. Also writes sitemap.xml and robots.txt.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { buildArticle, getExcerpt } from "../src/content/parse.js";
import { DEFAULT_IMAGE, PAGE_META, SITE_URL, titleFor } from "../src/content/site.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const template = fs.readFileSync(path.join(dist, "index.html"), "utf8");

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const abs = (u) => (u.startsWith("http") ? u : SITE_URL + u);

const articlesDir = path.join(root, "src/content/articles");
const articles = fs
  .readdirSync(articlesDir)
  .filter((f) => f.endsWith(".md"))
  .map((f) => buildArticle(fs.readFileSync(path.join(articlesDir, f), "utf8"), f))
  .sort((a, b) => a.order - b.order);

function setTag(html, re, tag) {
  return re.test(html) ? html.replace(re, tag) : html.replace("</head>", `  ${tag}\n  </head>`);
}

function withHead(html, { title, description, url, image, type = "website", jsonLd }) {
  let out = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(title)}</title>`);
  out = setTag(out, /<meta name="description"[^>]*>/, `<meta name="description" content="${esc(description)}" />`);
  out = setTag(out, /<link rel="canonical"[^>]*>/, `<link rel="canonical" href="${esc(url)}" />`);
  out = setTag(out, /<meta property="og:type"[^>]*>/, `<meta property="og:type" content="${type}" />`);
  out = setTag(out, /<meta property="og:title"[^>]*>/, `<meta property="og:title" content="${esc(title)}" />`);
  out = setTag(out, /<meta property="og:description"[^>]*>/, `<meta property="og:description" content="${esc(description)}" />`);
  out = setTag(out, /<meta property="og:url"[^>]*>/, `<meta property="og:url" content="${esc(url)}" />`);
  out = setTag(out, /<meta property="og:image"[^>]*>/, `<meta property="og:image" content="${esc(image)}" />`);
  out = setTag(out, /<meta name="twitter:image"[^>]*>/, `<meta name="twitter:image" content="${esc(image)}" />`);
  if (jsonLd) out = out.replace("</head>", `  <script type="application/ld+json">${JSON.stringify(jsonLd)}</script>\n  </head>`);
  return out;
}

const inline = (t) =>
  esc(t)
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" rel="noopener noreferrer">$1</a>')
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.+?)\*/g, "<em>$1</em>");

function bodyHtml(a) {
  const parts = [`<h1>${esc(a.title)}</h1>`];
  const meta = [a.category, a.readTime, a.publishedDate].filter(Boolean).join(" · ");
  if (meta) parts.push(`<p>${esc(meta)}</p>`);
  parts.push(`<p>Originally published on LinkedIn.</p>`);
  if (a.cover) parts.push(`<img src="${esc(a.cover)}" alt="${esc(a.coverAlt)}" />`);
  for (const b of a.blocks) {
    if (b.type === "p") parts.push(`<p>${inline(b.text)}</p>`);
    else if (b.type === "h2") parts.push(`<h2>${inline(b.text)}</h2>`);
    else if (b.type === "h3") parts.push(`<h3>${inline(b.text)}</h3>`);
    else if (b.type === "quote") parts.push(`<blockquote>${b.lines.map((l) => `<p>${inline(l)}</p>`).join("")}</blockquote>`);
    else if (b.type === "ul" || b.type === "ol") parts.push(`<${b.type}>${b.items.map((i) => `<li>${inline(i)}</li>`).join("")}</${b.type}>`);
    else if (b.type === "callout") parts.push(b.paras.map((p) => `<p>${p.map(inline).join("<br />")}</p>`).join(""));
    else if (b.type === "terms") parts.push(`<dl>${b.items.map((t) => `<dt>${inline(t.term)}</dt><dd>${inline(t.def)}</dd>`).join("")}</dl>`);
    else if (b.type === "steps")
      parts.push(`<ol>${b.items.map((s) => `<li><strong>${inline((s.n ? `Step ${s.n}: ` : "") + s.title)}</strong> ${s.body.map(inline).join(" ")}</li>`).join("")}</ol>`);
    else if (b.type === "image") parts.push(`<figure><img src="${esc(b.src)}" alt="${esc(b.caption)}" /><figcaption>${esc(b.caption)}</figcaption></figure>`);
    else if (b.type === "table")
      parts.push(`<table><thead><tr>${b.head.map((h) => `<th>${inline(h)}</th>`).join("")}</tr></thead><tbody>${b.rows.map((r) => `<tr>${r.map((c) => `<td>${inline(c)}</td>`).join("")}</tr>`).join("")}</tbody></table>`);
    else if (b.type === "hr") parts.push("<hr />");
  }
  if (a.linkedinUrl) parts.push(`<p><a href="${esc(a.linkedinUrl)}" rel="noopener noreferrer">Read the discussion on LinkedIn</a></p>`);
  return `<article>${parts.join("\n")}</article>`;
}

const write = (route, html) => {
  const dir = path.join(dist, route);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), html);
};

const urls = [];


// Static pages
for (const [ route, m ] of Object.entries(PAGE_META)) {
  const url = SITE_URL + (route === "/" ? "/" : route);
  const image = abs(DEFAULT_IMAGE);

  const personSchema = route === "/" ? {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Olamoyegun Abdulsalam",
    url: SITE_URL,
    image,
    jobTitle: "Web Developer",
    sameAs: [
      "https://github.com/olamoyegunabdulsalam",
      "https://www.instagram.com/abdulsalam_olamoyegun/",
      "https://www.linkedin.com/in/abdulsalam-olamoyegun/"
    ]
  } : undefined;

  const html = withHead(template, {
    title: titleFor(m.name),
    description: m.description,
    url,
    image,
    jsonLd: personSchema
  });

  if (route === "/") {
    fs.writeFileSync(path.join(dist, "index.html"), html);
  } else {
    write(route.slice(1), html);
  }

  urls.push({ loc: url });
}


// Articles (only those with text; empty drafts stay out of search)
for (const a of articles.filter((x) => x.blocks.length)) {
  const url = `${SITE_URL}/writing/${a.slug}`;
  const description = a.description || getExcerpt(a) || a.title;
  const image = abs(a.cover || DEFAULT_IMAGE);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: a.title,
    description,
    image,
    ...(a.isoDate ? { datePublished: a.isoDate, dateModified: a.isoDate } : {}),
    author: { "@type": "Person", name: "Abdulsalam Olamoyegun", url: SITE_URL },
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    ...(a.linkedinUrl ? { sameAs: a.linkedinUrl } : {}),
  };
  let html = withHead(template, { title: titleFor(a.title), description, url, image, type: "article", jsonLd });
  html = html.replace('<div id="root"></div>', `<div id="root">${bodyHtml(a)}</div>`);
  write(`writing/${a.slug}`, html);
  urls.push({ loc: url, lastmod: a.isoDate });
}

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
  .map((u) => `  <url><loc>${u.loc}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ""}</url>`)
  .join("\n")}\n</urlset>\n`;
fs.writeFileSync(path.join(dist, "sitemap.xml"), sitemap);
fs.writeFileSync(path.join(dist, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);
  console.log(`prerendered ${urls.length} pages + sitemap.xml + robots.txt`);
