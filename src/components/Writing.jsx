import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ARTICLES as SOURCE, getExcerpt, hasContent } from "../content/articles.js";
import { ArrowUpRight } from "lucide-react";
import { LineReveal, Reveal } from "./ui/Reveal.jsx";
import { LinkedinIcon, SOCIALS } from "./ui/SocialIcons.jsx";

const LINKEDIN_PROFILE = SOCIALS.find((s) => s.label === "LinkedIn")?.href;


// Layout rhythm repeats as you add articles: lead, offset, headline, lead, ...
const LAYOUT_CYCLE = ["lead", "offset", "headline", "lead"];

// "Sentence one. Sentence two" -> two display lines (titles without a break stay on one line)
const splitTitle = (t) => t.split(/(?<=[.”])\s+(?=[A-Z“])/);

const ARTICLES = SOURCE.map((a, i) => ({
  ...a,
  n: String(i + 1).padStart(2, "0"),
  lines: splitTitle(a.title),
  description: getExcerpt(a),
  layout: LAYOUT_CYCLE[i % LAYOUT_CYCLE.length],
  to: hasContent(a) ? `/writing/${a.slug}` : "",
  href: hasContent(a) ? "" : a.linkedinUrl,
}));

const TITLE_SIZE = {
  lead: "text-[2rem] leading-[1.02] sm:text-5xl lg:text-6xl",
  offset: "text-[2rem] leading-[1.02] sm:text-5xl lg:text-6xl",
  headline: "text-[2.1rem] leading-[1.02] sm:text-5xl lg:text-7xl",
};

function ReadLink({ linked, internal }) {
  if (!linked) {
    return (
      <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
        LinkedIn link coming soon
      </span>
    );
  }
  return (
    <span className="relative inline-flex items-center gap-2 pb-1 text-sm font-medium text-ink">
      {internal ? "Read article" : "Read on LinkedIn"}
      <ArrowUpRight
        size={16}
        aria-hidden="true"
        className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 motion-reduce:transition-none motion-reduce:transform-none"
      />
      <span className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-ink transition-transform duration-300 group-hover:scale-x-100 group-focus-visible:scale-x-100 motion-reduce:transition-none" />
    </span>
  );
}

function Article({ a }) {
  const internal = Boolean(a.to);
  const linked = internal || Boolean(a.href);
  const Wrapper = internal ? Link : linked ? "a" : "div";
  const wrapperProps = internal
    ? { to: a.to, "aria-label": `${a.title}. Read article` }
    : linked
      ? {
          href: a.href,
          target: "_blank",
          rel: "noopener noreferrer",
          "aria-label": `${a.title}. Read on LinkedIn (opens in a new tab)`,
        }
      : {};
  const offset = a.layout === "offset";
  const headline = a.layout === "headline";

  return (
    <motion.li
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="relative border-b border-line"
    >
      <Wrapper
        {...wrapperProps}
        className="group relative block rounded-sm py-10 outline-none focus-visible:ring-2 focus-visible:ring-violet focus-visible:ring-offset-4 focus-visible:ring-offset-paper md:py-16 lg:py-20"
      >
        {/* border draws across on hover / focus */}
        {linked && (
          <span
            aria-hidden="true"
            className="absolute -bottom-px left-0 h-px w-full origin-left scale-x-0 bg-violet transition-transform duration-500 group-hover:scale-x-100 group-focus-visible:scale-x-100 motion-reduce:transition-none"
          />
        )}

        {/* Banner image  */}
        {a.cover && (
          <div
            className={`mb-8 overflow-hidden rounded-2xl border border-line md:mb-10 ${headline ? "" : "lg:w-[72%]"} ${offset ? "lg:ml-auto" : ""}`}
          >
            <img
              src={a.cover}
              alt=""
              width="1200"
              height="630"
              loading="lazy"
              decoding="async"
              className="aspect-[1200/630] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
            />
          </div>
        )}

        <div className="grid gap-6 lg:grid-cols-12 lg:gap-x-8">
          {/* Number */}
          <div
            className={`flex items-baseline justify-between gap-4 lg:block ${
              offset
                ? "lg:order-last lg:col-span-3 lg:text-right"
                : headline
                  ? "lg:col-span-12"
                  : "lg:col-span-2"
            }`}
          >
            <span
              className={`font-display font-semibold leading-none tracking-[-0.06em] text-outline transition-colors duration-300 motion-reduce:transition-none group-hover:text-violet group-hover:[-webkit-text-stroke-color:var(--color-violet)] ${
                headline
                  ? "text-6xl md:text-7xl"
                  : "text-7xl md:text-8xl lg:text-9xl"
              }`}
            >
              {a.n}
            </span>
            {/* meta on mobile sits beside the number */}
            <span className="min-w-0 text-right font-mono text-[10px] uppercase leading-4 tracking-[0.16em] text-muted lg:hidden">
              {[a.category, a.readTime].filter(Boolean).join(" · ")}
            </span>
          </div>

          {/* Body */}
          <div
            className={`min-w-0 ${
              offset
                ? "lg:col-span-9 lg:col-start-1 lg:pl-12 lg:text-right"
                : headline
                  ? "lg:col-span-12"
                  : "lg:col-span-10"
            }`}
          >
            <div
              className={`hidden items-center gap-4 font-mono text-[10px] uppercase tracking-[0.16em] text-muted lg:flex ${
                offset ? "justify-end" : ""
              }`}
            >
              <span>{a.category}</span>
              {a.readTime && (
                <>
                  <span
                    aria-hidden="true"
                    className="h-px w-6 bg-line-strong"
                  />
                  <span>{a.readTime}</span>
                </>
              )}
              <span aria-hidden="true" className="h-px w-6 bg-line-strong" />
              <span className="inline-flex items-center gap-1.5">
                <LinkedinIcon size={12} />
                Originally on LinkedIn
              </span>
            </div>

            <h2
              className={`mt-0 font-display font-semibold tracking-[-0.045em] text-ink transition-transform duration-500 motion-reduce:transition-none lg:mt-5 ${
                linked
                  ? "group-hover:translate-x-2 motion-reduce:group-hover:translate-x-0"
                  : ""
              } ${offset && linked ? "lg:group-hover:-translate-x-2" : ""} ${TITLE_SIZE[a.layout]} ${
                headline ? "max-w-5xl" : "max-w-4xl"
              } ${offset ? "lg:ml-auto" : ""}`}
            >
              {a.lines.map((line, i) => (
                <span key={i} className={`block ${i > 0 ? "text-muted" : ""}`}>
                  {line}
                </span>
              ))}
            </h2>

            <div
              className={`mt-6 flex flex-col gap-6 md:mt-8 ${
                headline ? "lg:grid lg:grid-cols-12 lg:items-end lg:gap-8" : ""
              }`}
            >
              {a.description && (
                <p
                  className={`max-w-md text-[15px] leading-7 text-ink-soft md:text-base ${
                    headline ? "lg:col-span-6 lg:col-start-1" : ""
                  } ${offset ? "lg:ml-auto" : ""}`}
                >
                  {a.description}
                </p>
              )}
              <div className={headline ? "lg:col-span-6 lg:text-right" : ""}>
                <span className="mb-3 inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-muted lg:hidden">
                  <LinkedinIcon size={12} />
                  Originally on LinkedIn
                </span>
                <div>
                  <ReadLink linked={linked} internal={internal} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </Wrapper>
    </motion.li>
  );
}

export default function Writing() {
  return (
    <section id="writing" aria-label="Writing" className="px-5 md:px-10 lg:px-16 pt-16 pb-16 md:pt-24 md:pb-24">
      <div className="mx-auto max-w-7xl">
        {/* Introduction */}
        <header className="grid gap-10 pb-16 md:pb-24 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
              Writing / {String(ARTICLES.length).padStart(2, "0")}
            </span>
            <LineReveal
              as="h1"
              lines={["Things I", ["think about.", "text-muted"]]}
              className="mt-5 font-display text-[3.4rem] font-semibold leading-[0.9] tracking-[-0.06em] sm:text-7xl md:text-8xl lg:text-[9rem]"
            />
          </div>
          <Reveal delay={0.2} className="lg:col-span-4 lg:pb-3">
            <p className="max-w-sm text-[15px] leading-7 text-ink-soft md:text-base">
              Ideas and lessons on websites, technology, business, and building better digital experiences.
            </p>
            <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-line px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
              <LinkedinIcon size={12} />
              Published on LinkedIn
            </p>
          </Reveal>
        </header>

        <ol className="border-t border-line-strong">
          {ARTICLES.map((a) => (
            <Article key={a.n} a={a} />
          ))}
        </ol>

        {LINKEDIN_PROFILE && (
          <div className="mt-12">
            <a
              href={LINKEDIN_PROFILE}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 border-b border-ink/30 pb-0.5 text-sm font-medium transition-colors hover:border-ink"
            >
              Follow me on LinkedIn <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
