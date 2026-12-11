// Pure content helpers (no Vite-specific APIs) so the build-time prerender script can reuse them.

export function parseArticle(src = "") {
  const blocks = [];
  let para = [];
  let list = null;
  let inQuote = false;
  const flushPara = () => {
    if (para.length) blocks.push({ type: "p", text: para.join(" ") });
    para = [];
  };
  const flushList = () => {
    if (list) blocks.push(list);
    list = null;
  };
  const pushItem = (type, text) => {
    flushPara();
    if (!list || list.type !== type) {
      flushList();
      list = { type, items: [] };
    }
    list.items.push(text);
  };
  const groups = (body) => {
    const out = [[]];
    body.forEach((l) => (l ? out[out.length - 1].push(l) : out.push([])));
    return out.filter((g) => g.length);
  };
  const fenced = (kind, body) => {
    if (kind === "steps")
      return {
        type: "steps",
        items: groups(body).map(([head, ...rest]) => {
          const m = head.match(/^Step\s+(\d+):\s*(.*)$/i);
          return { n: m ? m[1] : "", title: m ? m[2] : head, body: rest };
        }),
      };
    if (kind === "terms")
      return {
        type: "terms",
        items: body.filter(Boolean).map((l) => {
          const i = l.indexOf(":");
          return { term: l.slice(0, i).trim(), def: l.slice(i + 1).trim() };
        }),
      };
    return { type: "callout", paras: groups(body) };
  };

  const cells = (row) => row.replace(/^\||\|$/g, "").split("|").map((c) => c.trim());
  const lines = src.split("\n");
  for (let idx = 0; idx < lines.length; idx++) {
    const line = lines[idx].trim();
    let m;
    const wasQuote = inQuote;
    inQuote = false;
    if (!line) {
      flushPara();
      flushList();
    } else if ((m = line.match(/^:::(\w+)$/))) {
      flushPara();
      flushList();
      const body = [];
      idx++;
      while (idx < lines.length && lines[idx].trim() !== ":::") body.push(lines[idx++].trim());
      blocks.push(fenced(m[1], body));
    } else if (line.startsWith("|") && /^\|?[\s:|-]+\|?$/.test((lines[idx + 1] || "").trim())) {
      // Markdown table: header row, separator row (:---: sets alignment), then body rows
      flushPara();
      flushList();
      const head = cells(line);
      const align = cells(lines[idx + 1].trim()).map((c) => (/^:-+:$/.test(c) ? "center" : /-+:$/.test(c) ? "right" : "left"));
      const rows = [];
      idx += 2;
      while (idx < lines.length && lines[idx].trim().startsWith("|")) rows.push(cells(lines[idx++].trim()));
      idx--;
      blocks.push({ type: "table", head, align, rows });
    } else if (line === "---") {
      flushPara();
      flushList();
      blocks.push({ type: "hr" });
    } else if ((m = line.match(/^!\[(.*?)\]\((.+?)\)$/))) {
      flushPara();
      flushList();
      blocks.push({ type: "image", caption: m[1], src: m[2] });
    } else if ((m = line.match(/^###\s+(.*)$/))) {
      flushPara();
      flushList();
      blocks.push({ type: "h3", text: m[1] });
    } else if ((m = line.match(/^##\s+(.*)$/))) {
      flushPara();
      flushList();
      blocks.push({ type: "h2", text: m[1] });
    } else if ((m = line.match(/^>\s+(.*)$/))) {
      flushPara();
      flushList();
      const last = blocks[blocks.length - 1];
      if (wasQuote && last?.type === "quote") last.lines.push(m[1]);
      else blocks.push({ type: "quote", lines: [m[1]] });
      inQuote = true;
    } else if ((m = line.match(/^[-*•]\s+(.*)$/))) pushItem("ul", m[1]);
    else if ((m = line.match(/^\d+[.)]\s+(.*)$/))) pushItem("ol", m[1]);
    else {
      flushList();
      para.push(line);
    }
  }
  flushPara();
  flushList();
  return blocks;
}

// Plain text of an inline string (emphasis markers removed).
const plain = (s) =>
  s.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/\*\*(.+?)\*\*/g, "$1").replace(/\*(.+?)\*/g, "$1");

/**
 * Excerpt = the article's own opening, verbatim: the first paragraphs until
 * there is enough to read (cut at a word boundary if long). Never reworded.
 */
export function getExcerpt(a, max = 190) {
  let text = "";
  for (const b of a.blocks) {
    if (b.type !== "p") {
      if (text) break; // stop at the first non-paragraph after the opening
      continue; // skip a leading heading such as "Introduction"
    }
    text += (text ? " " : "") + plain(b.text);
    if (text.length >= 100 && /[.?!”"]$/.test(text)) break;
  }
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  return cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:\s]+$/, "") + "…";
}

export { plain };

/** Reads the `key: value` lines between the opening and closing --- of a .md file. */
export function parseFrontmatter(raw) {
  const text = raw.replace(/^\uFEFF/, "").replace(/\r\n/g, "\n");
  const m = text.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!m) return { meta: {}, body: text };
  const meta = {};
  m[1].split("\n").forEach((line) => {
    const i = line.indexOf(":");
    if (i < 1) return;
    meta[line.slice(0, i).trim()] = line.slice(i + 1).trim().replace(/^["']|["']$/g, "");
  });
  return { meta, body: m[2] };
}

/** One .md file -> one article object used by the site and the prerender script. */
export function buildArticle(raw, filename = "") {
  const { meta, body } = parseFrontmatter(raw);
  const slug = meta.slug || filename.replace(/^.*\//, "").replace(/\.md$/, "").replace(/^\d+-/, "");
  return {
    slug,
    title: meta.title || slug,
    category: meta.category || "",
    readTime: meta.readTime || "",
    publishedDate: meta.date || "",
    isoDate: meta.isoDate || "",
    linkedinUrl: meta.linkedin || "",
    cover: meta.cover || "",
    coverAlt: meta.coverAlt || meta.title || "",
    description: meta.description || "",
    order: Number(meta.order) || 999,
    content: body.trim(),
    blocks: parseArticle(body),
  };
}
