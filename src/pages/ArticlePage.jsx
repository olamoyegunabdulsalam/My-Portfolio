import { Fragment, useEffect, useMemo, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { motion, useScroll, useSpring } from "framer-motion";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { ARTICLES, getArticle, getExcerpt, hasContent } from "../content/articles.js";
import { LinkedinIcon } from "../components/ui/SocialIcons.jsx";
import { usePageMeta } from "../hooks/usePageMeta.js";

const FOCUS =
  "outline-none focus-visible:ring-2 focus-visible:ring-violet focus-visible:ring-offset-4 focus-visible:ring-offset-paper";

const slugify = (t) =>
  t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

// "1. Your Domain..." -> { n: "1", text: "Your Domain..." }
const splitNumber = (t) => {
  const m = t.match(/^(\d+)\.\s+(.*)$/);
  return m ? { n: m[1], text: m[2] } : { n: "", text: t };
};

/* **bold**, *italic* and [links](https://...) from the source text */
function Inline({ text }) {
  const parts = text.split(/(\*\*.+?\*\*|\*.+?\*|\[[^\]]+\]\([^)]+\))/g).filter(Boolean);
  return parts.map((p, i) => {
    if (p.startsWith("**")) return <strong key={i} className="font-semibold text-ink"><Inline text={p.slice(2, -2)} /></strong>;
    if (p.startsWith("*")) return <em key={i}><Inline text={p.slice(1, -1)} /></em>;
    const link = p.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link)
      return (
        <a
          key={i}
          href={link[2]}
          target="_blank"
          rel="noopener noreferrer"
          className={`rounded-sm border-b border-ink/40 text-ink transition-colors hover:border-ink ${FOCUS}`}
        >
          {link[1]}
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      );
    return <Fragment key={i}>{p}</Fragment>;
  });
}

// A paragraph that is entirely a spoken line: “...”
const isSpeech = (t) => /^[“"].+[”"]$/.test(t);
// A paragraph that is just a web address: mybusiness.com or https://
const isAddress = (t) => /^(https?:\/\/)?[\w.-]*(\.[a-z]{2,})?\/?$/i.test(t) && /(\.[a-z]{2,}|:\/\/)$/i.test(t);

function Block({ b }) {
  switch (b.type) {
    case "h2": {
      const { n, text } = splitNumber(b.text);
      return (
        <h2 id={slugify(b.text)} className="mt-20 mb-6 scroll-mt-28 border-t border-line pt-8">
          {n && (
            <span aria-hidden="true" className="mb-3 block font-display text-6xl font-semibold leading-none tracking-[-0.06em] text-outline md:text-7xl">
              {n.padStart(2, "0")}
            </span>
          )}
          <span className="block font-display text-3xl font-semibold leading-[1.06] tracking-[-0.045em] text-ink md:text-5xl">
            <Inline text={text} />
          </span>
        </h2>
      );
    }
    case "h3": {
      const { n, text } = splitNumber(b.text);
      return (
        <h3 id={slugify(b.text)} className="mt-14 mb-4 flex scroll-mt-28 items-baseline gap-4">
          {n && (
            <span aria-hidden="true" className="font-display text-4xl font-semibold leading-none tracking-[-0.06em] text-outline md:text-5xl">
              {n.padStart(2, "0")}
            </span>
          )}
          <span className="font-display text-2xl font-semibold leading-[1.1] tracking-[-0.035em] text-ink md:text-3xl">
            <Inline text={text} />
          </span>
        </h3>
      );
    }
    case "quote":
      return (
        <blockquote className="my-14 border-l-2 border-violet pl-6 md:-ml-10 md:pl-8">
          <p className="font-display text-[1.65rem] font-medium leading-[1.18] tracking-[-0.035em] text-ink md:text-[2.5rem]">
            {b.lines.map((l, i) => (
              <span key={i} className={`block ${i > 0 ? "text-muted" : ""}`}>
                <Inline text={l} />
              </span>
            ))}
          </p>
        </blockquote>
      );
    case "callout":
      return (
        <div className="my-10 rounded-2xl border border-line-strong bg-paper-raised/70 px-6 py-6 md:px-8 md:py-7">
          {b.paras.map((lines, i) => (
            <p key={i} className={`font-display text-xl font-medium leading-snug tracking-[-0.02em] text-ink md:text-2xl ${i > 0 ? "mt-4" : ""}`}>
              {lines.map((l, k) => (
                <span key={k} className="block"><Inline text={l} /></span>
              ))}
            </p>
          ))}
        </div>
      );
    case "terms":
      return (
        <dl className="my-12 grid border-t border-line sm:grid-cols-2 md:-mx-10">
          {b.items.map((t, i) => (
            <div key={t.term} className={`border-b border-line px-0 py-6 sm:px-6 ${i % 2 === 0 ? "sm:border-r" : ""}`}>
              <dt className="font-display text-2xl font-semibold tracking-[-0.035em] text-ink">{t.term}</dt>
              <dd className="mt-2 text-base leading-7 text-ink-soft">{t.def}</dd>
            </div>
          ))}
        </dl>
      );
    case "steps":
      return (
        <ol className="relative my-12 md:-mx-10">
          <span aria-hidden="true" className="absolute bottom-3 left-[1.15rem] top-3 w-px bg-line-strong md:left-[1.15rem]" />
          {b.items.map((s, i) => (
            <motion.li
              key={s.title}
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="relative pb-9 pl-14 last:pb-0"
            >
              <span aria-hidden="true" className="absolute left-0 top-0 flex h-[2.3rem] w-[2.3rem] items-center justify-center rounded-full border border-line-strong bg-paper font-mono text-xs text-ink">
                {s.n || i + 1}
              </span>
              <h3 className="font-display text-2xl font-semibold tracking-[-0.035em] text-ink md:text-3xl">{s.title}</h3>
              <div className="mt-2 space-y-1 text-base leading-7 text-ink-soft">
                {s.body.map((l, k) => (
                  <p key={k} className={isSpeech(l) ? "font-display italic text-ink" : ""}>
                    <Inline text={l} />
                  </p>
                ))}
              </div>
            </motion.li>
          ))}
        </ol>
      );
    case "table":
      return (
        <div className="my-10 overflow-x-auto md:-mx-10">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-y border-line-strong">
                {b.head.map((h, i) => (
                  <th key={i} scope="col" className={`px-0 py-3 font-mono text-[11px] font-normal uppercase tracking-[0.14em] text-muted sm:px-6 ${b.align[i] === "right" ? "text-right" : b.align[i] === "center" ? "text-center" : ""}`}>
                    <Inline text={h} />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {b.rows.map((r, ri) => (
                <tr key={ri} className="border-b border-line">
                  {r.map((c, ci) => (
                    <td key={ci} className={`px-0 py-4 align-baseline sm:px-6 ${ci === 0 ? "font-display text-lg font-medium tracking-[-0.02em] text-ink md:text-xl" : "font-mono text-sm text-ink-soft md:text-base"} ${b.align[ci] === "right" ? "text-right" : b.align[ci] === "center" ? "text-center" : ""}`}>
                      <Inline text={c} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "image":
      return (
        <figure className="my-12 md:-mx-10">
          <img src={b.src} alt={b.caption} loading="lazy" decoding="async" className="w-full rounded-2xl border border-line" />
          {b.caption && (
            <figcaption className="mt-3 font-mono text-[11px] uppercase tracking-[0.12em] text-muted">{b.caption}</figcaption>
          )}
        </figure>
      );
    case "ul":
      return (
        <ul className="my-8 space-y-3 border-y border-line py-6">
          {b.items.map((it, i) => (
            <li key={i} className="relative pl-7 text-ink">
              <span aria-hidden="true" className="absolute left-0 top-[0.85em] h-px w-4 bg-violet" />
              <Inline text={it} />
            </li>
          ))}
        </ul>
      );
    case "ol":
      return (
        <ol className="my-8 space-y-3 border-y border-line py-6">
          {b.items.map((it, i) => (
            <li key={i} className="relative pl-9 text-ink">
              <span aria-hidden="true" className="absolute left-0 top-[0.2em] font-mono text-xs text-muted">{String(i + 1).padStart(2, "0")}</span>
              <Inline text={it} />
            </li>
          ))}
        </ol>
      );
    case "hr":
      return <hr className="my-14 border-line-strong" />;
    default:
      if (isAddress(b.text))
        return (
          <p className="my-6">
            <code className="inline-block rounded-full border border-line-strong bg-paper-raised px-4 py-1.5 font-mono text-sm text-ink md:text-base">{b.text}</code>
          </p>
        );
      if (isSpeech(b.text))
        return (
          <p className="my-8 font-display text-[1.35rem] italic leading-snug tracking-[-0.02em] text-ink md:text-[1.6rem]">
            <Inline text={b.text} />
          </p>
        );
      return (
        <p className="my-6">
          <Inline text={b.text} />
        </p>
      );
  }
}

function ReadingProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28, restDelta: 0.001 });
  return <motion.div aria-hidden="true" style={{ scaleX }} className="fixed left-0 right-0 top-0 z-50 h-0.5 origin-left bg-violet" />;
}

/* Desktop-only "On this page" list built from the article's own headings */
function Contents({ items }) {
  const [active, setActive] = useState("");
  useEffect(() => {
    const els = items.map((h) => document.getElementById(h.id)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-20% 0px -70% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [items]);

  // Always keep the grid column so the reading column stays centred, even with no list.
  if (items.length < 3) return <div aria-hidden="true" className="hidden xl:block" />;
  return (
    <nav aria-label="On this page" className="sticky top-28 ml-auto hidden max-w-[15rem] xl:block">
      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">On this page</p>
      <ol className="mt-4 space-y-3 border-l border-line">
        {items.map((h) => (
          <li key={h.id}>
            <a
              href={`#${h.id}`}
              onClick={(e) => {
                e.preventDefault();
                document.getElementById(h.id)?.scrollIntoView({ behavior: "smooth" });
              }}
              aria-current={active === h.id ? "true" : undefined}
              className={`-ml-px block border-l py-0.5 text-[13px] leading-5 transition-colors ${h.sub ? "pl-8" : "pl-4"} ${FOCUS} ${
                active === h.id ? "border-violet text-ink" : "border-transparent text-muted hover:text-ink"
              }`}
            >
              {h.label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

export default function ArticlePage() {
  const { slug } = useParams();
  const article = getArticle(slug);
  usePageMeta(
    article?.title ?? "",
    article ? article.description || getExcerpt(article) || `${article.title}, an article by Abdulsalam.` : "",
    { path: `/writing/${slug}`, image: article?.cover }
  );

  const headings = useMemo(() => {
    const all = (article?.blocks ?? []).filter((b) => b.type === "h2" || b.type === "h3");
    // Long articles: list main sections only so the sidebar fits on screen
    const list = all.length > 12 ? all.filter((b) => b.type === "h2") : all;
    return list.map((b) => ({ id: slugify(b.text), label: b.text, sub: b.type === "h3" }));
  }, [article]);

  if (!article) return <Navigate to="/writing" replace />;

  const i = ARTICLES.findIndex((a) => a.slug === slug);
  const next = ARTICLES[(i + 1) % ARTICLES.length];
  const meta = [article.category, article.readTime, article.publishedDate].filter(Boolean);

  return (
    <article className="px-5 pb-24 pt-28 md:px-10 md:pt-36 lg:px-16">
      <ReadingProgress />
      <div className="mx-auto max-w-7xl">
        <Link to="/writing" className={`group inline-flex items-center gap-2 rounded-sm font-mono text-[11px] uppercase tracking-[0.16em] text-muted transition-colors hover:text-ink ${FOCUS}`}>
          <ArrowLeft size={14} aria-hidden="true" className="transition-transform duration-300 group-hover:-translate-x-1 motion-reduce:transition-none" />
          Writing / {String(i + 1).padStart(2, "0")}
        </Link>

        <header className="mt-10 grid gap-8 border-b border-line pb-12 lg:grid-cols-12 lg:gap-12 lg:pb-16">
          <div className="lg:col-span-10">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">{meta.join("  ·  ")}</p>
            <h1 className="mt-5 max-w-5xl font-display text-[2.1rem] font-semibold leading-[1.02] tracking-[-0.05em] text-ink sm:text-5xl md:text-6xl lg:text-7xl">{article.title}</h1>
            <p className="mt-8 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-soft"><LinkedinIcon size={13} />Originally published on LinkedIn</p>
          </div>
          <div aria-hidden="true" className="font-display text-7xl font-semibold leading-none tracking-[-0.06em] text-outline lg:col-span-2 lg:text-right lg:text-8xl">{String(i + 1).padStart(2, "0")}</div>
        </header>

        {article.cover && (
          <figure className="mt-10 md:mt-14">
            <img
              src={article.cover}
              alt={article.coverAlt}
              fetchpriority="high"
              decoding="async"
              className="w-full rounded-3xl border border-line"
            />
          </figure>
        )}

        <div className="mt-14 md:mt-20 xl:grid xl:grid-cols-[minmax(0,1fr)_40rem_minmax(0,1fr)] xl:gap-10">
          <Contents items={headings} />

          <div className="mx-auto w-full max-w-[40rem] text-[1.0625rem] leading-[1.8] text-ink-soft md:text-[1.1875rem]">
            {hasContent(article) ? (
              article.blocks.map((b, k) => <Block key={k} b={b} />)
            ) : (
              <p className="rounded-2xl border border-line p-6 text-base leading-7">
                The full text of this article is being added to the site.
                {article.linkedinUrl && " You can read it on LinkedIn in the meantime."}
              </p>
            )}

            <footer className="mt-20 border-t border-line-strong pt-8">
              <p className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-muted"><LinkedinIcon size={13} />Originally published on LinkedIn</p>
              {article.linkedinUrl && (
                <p className="mt-4">
                  <a href={article.linkedinUrl} target="_blank" rel="noopener noreferrer" className={`group inline-flex items-center gap-2 rounded-sm border-b border-ink/30 pb-0.5 font-sans text-base font-medium text-ink transition-colors hover:border-ink ${FOCUS}`}>
                    Read the discussion on LinkedIn
                    <ArrowUpRight size={16} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none" />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </p>
              )}
            </footer>
          </div>
        </div>

        <Link to={`/writing/${next.slug}`} className={`group mt-20 block rounded-sm border-t border-line-strong pt-8 md:mt-28 ${FOCUS}`}>
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">Next article</span>
          <span className="mt-4 flex items-start justify-between gap-6">
            <span className="max-w-4xl font-display text-3xl font-semibold leading-[1.05] tracking-[-0.045em] text-ink transition-transform duration-500 group-hover:translate-x-2 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 md:text-5xl">{next.title}</span>
            <ArrowUpRight size={28} aria-hidden="true" className="mt-2 shrink-0 text-muted transition-colors group-hover:text-ink" />
          </span>
        </Link>
      </div>
    </article>
  );
}
