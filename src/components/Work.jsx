import { useEffect, useRef, useState } from "react";
import {
  motion,
  useInView,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import SectionHeading from "./ui/SectionHeading.jsx";
import { LineReveal, Reveal } from "./ui/Reveal.jsx";
import Magnetic from "./ui/Magnetic.jsx";

/* Project data */
const VENDORLY = {
  title: "Vendorly",
  type: "SaaS Product",

  problem: "Social media sellers often struggle to organize their products in one place, making it harder for customers to browse available items without repeatedly requesting product pictures and details.",

  built: "A shareable online storefront that allows sellers to display their products in an organized catalog, while enabling customers to contact sellers and place orders through WhatsApp. The platform also includes AI-powered tools for creating product marketing campaigns.",

  stack: ["React", "Tailwind CSS", "Supabase", "AI"],
  url: "https://vendorly.com.ng",
  image: "/vendorly.png",
};

const AUDITIQ = {
  title: "AuditIQ",
  type: "Web Application",

  problem: "Website owners can struggle to identify performance, SEO, accessibility, and technical issues that may affect their websites, especially when audit reports are difficult to interpret.",

  built: "A website audit tool that analyzes websites using PageSpeed Insights and presents audit results with actionable recommendations, helping website owners understand potential issues and prioritize improvements.",

  stack: ["React", "Supabase", "Google PageSpeed Insights"],
  url: "https://auditiq-psi.vercel.app/",
  image: "/auditiq.png",
};


const DEVBALANCE = {
  title: "DevBalance",
  type: "Developer tool",
  problem:
    "Long coding sessions make it easy to skip breaks and lose focus.",
  built:
    "A VS Code extension designed to help developers maintain focus while building healthier work habits through timed breaks and productivity sessions.",
  stack: ["JavaScript", "VS Code", "Supabase"],
  url: "https://devbalance.vercel.app/",
  image: "/devbalance.png",
};

const FESTIVA = {
  title: "Festiva",
  type: "Personal project",
  built:
    "A seasonal celebration platform that brings every festive moment to life with daily inspirational quotes, fun challenges, and personalized greeting cards users can create and share with loved ones.",
  problem: "",
  stack: [],
  url: "https://festiva.buildwithabdul.name.ng/",
  image: "/festiva.png",
};

/* Shared bits */
function Facts({ p, dark = false }) {
  const line = dark ? "border-paper/15" : "border-line";
  const label = dark ? "text-paper/50" : "text-muted";
  const body = dark ? "text-paper/80" : "text-ink-soft";
  return (
    <dl className={`border-t ${line}`}>
      {[
        ["Problem", p.problem],
        ["What I built", p.built],
      ].map(([k, v]) => (
        <div key={k} className={`grid gap-1 border-b ${line} py-5 sm:grid-cols-[8rem_1fr] sm:gap-6`}>
          <dt className={`font-mono text-[10px] uppercase tracking-[0.16em] pt-1 ${label}`}>{k}</dt>
          <dd className={`text-[15px] leading-7 ${body}`}>{v}</dd>
        </div>
      ))}
      <div className={`grid gap-2 border-b ${line} py-5 sm:grid-cols-[8rem_1fr] sm:gap-6`}>
        <dt className={`font-mono text-[10px] uppercase tracking-[0.16em] pt-1.5 ${label}`}>Tech</dt>
        <dd className="flex flex-wrap gap-2">
          {p.stack.map((t) => (
            <span
              key={t}
              className={`rounded-full border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] ${
                dark ? "border-paper/20 text-paper/70" : "border-line text-muted"
              }`}
            >
              {t}
            </span>
          ))}
        </dd>
      </div>
    </dl>
  );
}

function VisitLink({ url, name, dark = false }) {
  if (!url) {
    return (
      <span className={`font-mono text-[11px] ${dark ? "text-paper/50" : "text-muted"}`}>
        Live link coming soon
      </span>
    );
  }
  return (
    <Magnetic>
      <a
        href={url}
        target="_blank"
        rel="noreferrer"
        className={`group inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-medium transition-opacity hover:opacity-90 ${
          dark ? "bg-paper text-ink" : "gradient-cta text-paper"
        }`}
      >
        Visit {name}
        <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </a>
    </Magnetic>
  );
}

function BrowserFrame({ children, className = "" }) {
  return (
    <div className={`overflow-hidden rounded-2xl border border-line-strong/70 bg-paper-raised shadow-[0_30px_60px_-30px_rgba(21,23,26,0.35)] ${className}`}>
      <div className="flex items-center gap-1.5 border-b border-line bg-paper px-4 py-2.5" aria-hidden="true">
        <span className="h-2 w-2 rounded-full bg-line-strong" />
        <span className="h-2 w-2 rounded-full bg-line-strong" />
        <span className="h-2 w-2 rounded-full bg-line-strong" />
      </div>
      {children}
    </div>
  );
}

/* 01 · Vendorly — a scroll-driven product tour */
/* Zooms into different parts of the real screenshot as steps scroll.  */
const TOUR = [
  {
    key: "storefront",
    title: "Storefront",
    text: "One shareable link for the whole business, instead of reposting products again and again.",
    view: { scale: 2.1, x: 0.72, y: 0.4 },
  },
  {
    key: "catalog",
    title: "Product catalog",
    text: "A simple catalog so buyers can see what's available without having to ask.",
    view: { scale: 3.1, x: 0.72, y: 0.52 },
  },
  {
    key: "whatsapp",
    title: "WhatsApp ordering",
    text: "WhatsApp stays the ordering channel, because it's where customers already are.",
    view: { scale: 2.6, x: 0.8, y: 0.74 },
  },
  {
    key: "dashboard",
    title: "Seller dashboard",
    text: "Sellers keep track of products and orders from their phone.",
    view: { scale: 3, x: 0.56, y: 0.83 },
  },
  {
    key: "ai",
    title: "AI marketing studio",
    text: "Create marketing campaigns with AI. This is the part I'm building now.",
    view: { scale: 1, x: 0.5, y: 0.5 },
  },
];

function TourStep({ step, index, onActive, active }) {
  const ref = useRef(null);
  const inView = useInView(ref, { margin: "-45% 0px -45% 0px" });
  useEffect(() => {
    if (inView) onActive(index);
  }, [inView, index, onActive]);
  return (
    <div
      ref={ref}
      className={`flex min-h-[38vh] flex-col justify-center py-6 lg:min-h-[62vh] transition-opacity duration-500 ${
        active ? "opacity-100" : "opacity-35"
      }`}
    >
      <span className="font-mono text-[11px] text-muted">
        {String(index + 1).padStart(2, "0")} / {String(TOUR.length).padStart(2, "0")}
        {step.inProgress && <span className="ml-3 rounded-full border border-violet/40 px-2 py-0.5 text-violet">In progress</span>}
      </span>
      <h4 className="mt-3 font-display text-3xl md:text-4xl font-semibold tracking-[-0.04em]">
        {step.title}
      </h4>
      <p className="mt-3 max-w-sm text-[15px] leading-7 text-ink-soft">{step.text}</p>
    </div>
  );
}

function Vendorly() {
  const [i, setI] = useState(0);
  const v = TOUR[i].view;

  return (
    <article id="vendorly" aria-labelledby="vendorly-title" className="mt-16 md:mt-24 scroll-mt-24">
      <div className="rounded-3xl border border-line px-5 py-10 md:px-12 md:py-16">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
            Case study · {VENDORLY.type}
          </span>
        </div>

        <h3 id="vendorly-title" className="sr-only">Vendorly</h3>
        <LineReveal
          as="p"
          lines={["Sell on social.", ["Own your catalog.", "text-muted"]]}
          className="mt-6 font-display text-5xl font-semibold leading-[0.95] tracking-[-0.055em] md:text-7xl lg:text-[6.5rem]"
        />

        <div className="mt-10 max-w-3xl">
          <Facts p={VENDORLY} />
        </div>

        {/* Product tour */}
        <div className="mt-14 grid gap-6 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <div className="sticky top-16 z-10 lg:top-28">
              <BrowserFrame>
                <div className="relative aspect-[1344/642] w-full overflow-hidden bg-paper">
                  <motion.img
                    src={VENDORLY.image}
                    alt="Vendorly landing page showing a storefront and a WhatsApp order conversation"
                    width="1344"
                    height="642"
                    loading="lazy"
                    decoding="async"
                    initial={false}
                    animate={{ scale: v.scale, originX: v.x, originY: v.y }}
                    transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0 h-full w-full object-cover will-change-transform"
                  />
                </div>
              </BrowserFrame>
              <p className="mt-3 font-mono text-[10px] text-muted" aria-live="polite">
                Now showing: {TOUR[i].title}
              </p>
            </div>
          </div>

          <div className="lg:col-span-5">
            {TOUR.map((s, idx) => (
              <TourStep key={s.key} step={s} index={idx} active={i === idx} onActive={setI} />
            ))}
            <div className="pt-4">
              <VisitLink url={VENDORLY.url} name="Vendorly" />
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

/* 02 · AuditIQ — dark, overlapping, "a beautiful site can perform badly" */
const AUDIT_AREAS = ["Performance", "SEO", "Accessibility", "Best practices"];

function AuditIQ() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [50, -50]);

  return (
    <article ref={ref} aria-labelledby="auditiq-title" className="mt-16 md:mt-28">
      <div className="relative overflow-hidden rounded-[2.5rem] bg-ink text-paper px-6 py-14 md:px-14 md:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full opacity-40"
          style={{ background: "radial-gradient(circle, rgba(109,40,217,0.5), transparent 65%)" }}
        />
        <div className="relative grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-6">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-paper/50">
              {AUDITIQ.type}
            </span>
            <h3 id="auditiq-title" className="sr-only">AuditIQ</h3>
            <LineReveal
              as="p"
              lines={["A beautiful", "website can still", ["perform badly.", "text-paper/45"]]}
              className="mt-5 font-display text-5xl font-semibold leading-[0.95] tracking-[-0.055em] md:text-7xl"
            />
            <p className="mt-6 max-w-md text-[15px] leading-7 text-paper/70">
              AuditIQ checks a site across four areas and explains what to
              fix in plain language.
            </p>
            <ul className="mt-6 flex flex-wrap gap-2" aria-label="What AuditIQ evaluates">
              {AUDIT_AREAS.map((a) => (
                <li key={a} className="rounded-full border border-paper/25 px-4 py-2 font-display text-sm text-paper">
                  {a}
                </li>
              ))}
            </ul>
            <div className="mt-10"><Facts p={AUDITIQ} dark /></div>
            <div className="mt-8"><VisitLink url={AUDITIQ.url} name="AuditIQ" dark /></div>
          </div>

          <div className="lg:col-span-6 lg:-mr-24 lg:mt-16">
            <motion.div style={{ y }} className="lg:rotate-[-2.5deg]">
              <BrowserFrame className="!border-paper/15 !bg-ink">
                <img
                  src={AUDITIQ.image}
                  alt="AuditIQ home page asking why a website isn't generating leads, with a field to run a free audit"
                  width="1346"
                  height="630"
                  loading="lazy"
                  decoding="async"
                  className="w-full"
                />
              </BrowserFrame>
            </motion.div>
          </div>
        </div>
      </div>
    </article>
  );
}

/* 03 · DevBalance — quieter split, image scales in with scroll        */
function DevBalance() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1.12, 1]);

  return (
    <article ref={ref} aria-labelledby="devbalance-title" className="mt-16 md:mt-28">
      <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-16">
        <div className="order-2 lg:order-1">
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
            {DEVBALANCE.type}
          </span>
          <h3 id="devbalance-title" className="mt-3 font-display text-5xl md:text-6xl font-semibold tracking-[-0.055em]">
            DevBalance
          </h3>
          <div className="mt-8"><Facts p={DEVBALANCE} /></div>
          <div className="mt-8"><VisitLink url={DEVBALANCE.url} name="DevBalance" /></div>
        </div>
        <div className="order-1 lg:order-2 overflow-hidden rounded-[2rem] border border-line bg-paper-raised">
          <motion.img
            style={{ scale }}
            src={DEVBALANCE.image}
            alt="DevBalance project preview"
            width="1343"
            height="640"
            loading="lazy"
            decoding="async"
            className="w-full will-change-transform"
          />
        </div>
      </div>
    </article>
  );
}

/* 04 · Festiva  */
function Festiva() {
  const rows = [
    FESTIVA.problem && ["Problem", FESTIVA.problem],
    ["What I built", FESTIVA.built],
  ].filter(Boolean);

  return (
    <article aria-labelledby="festiva-title" className="mt-16 md:mt-28">
      <div className="relative overflow-hidden rounded-[2.5rem] bg-[#7a0f1d] px-6 py-14 text-[#fdf3e7] md:px-14 md:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 -bottom-24 h-96 w-96 rounded-full opacity-40"
          style={{ background: "radial-gradient(circle, rgba(253,243,231,0.35), transparent 65%)" }}
        />

        <div className="relative mx-auto max-w-3xl text-center">
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#fdf3e7]/60">
            {FESTIVA.type}
          </span>
          <h3 id="festiva-title" className="sr-only">Festiva</h3>
          <LineReveal
            as="p"
            lines={["Celebrate", ["every moment.", "text-[#fdf3e7]/55"]]}
            className="mt-5 font-display text-5xl font-semibold leading-[0.95] tracking-[-0.055em] md:text-7xl lg:text-[6.5rem]"
          />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto mt-12 max-w-4xl"
        >
          <BrowserFrame className="!border-[#fdf3e7]/20 !bg-[#5e0b16]">
            <div className="aspect-video w-full overflow-hidden">
              <img
                src={FESTIVA.image}
                alt="Festiva website homepage"
                width="1280"
                height="720"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-top"
              />
            </div>
          </BrowserFrame>
        </motion.div>

        <div className="relative mx-auto mt-12 max-w-3xl">
          <dl className="border-t border-[#fdf3e7]/20">
            {rows.map(([k, v]) => (
              <div key={k} className="grid gap-1 border-b border-[#fdf3e7]/20 py-5 sm:grid-cols-[8rem_1fr] sm:gap-6">
                <dt className="pt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#fdf3e7]/55">{k}</dt>
                <dd className="text-[15px] leading-7 text-[#fdf3e7]/85">{v}</dd>
              </div>
            ))}
            {FESTIVA.stack.length > 0 && (
              <div className="grid gap-2 border-b border-[#fdf3e7]/20 py-5 sm:grid-cols-[8rem_1fr] sm:gap-6">
                <dt className="pt-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#fdf3e7]/55">Tech</dt>
                <dd className="flex flex-wrap gap-2">
                  {FESTIVA.stack.map((t) => (
                    <span key={t} className="rounded-full border border-[#fdf3e7]/25 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[#fdf3e7]/75">
                      {t}
                    </span>
                  ))}
                </dd>
              </div>
            )}
          </dl>
          <div className="mt-8"><VisitLink url={FESTIVA.url} name="Festiva" dark /></div>
        </div>
      </div>
    </article>
  );
}

export default function Work() {
  return (
    <section id="work" className="relative px-5 md:px-10 lg:px-16 py-24 md:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="SELECTED WORK"
          lead="Things I've built"
          trail="to solve real problems."
          align="right"
        />
        <Reveal className="max-w-md text-[15px] leading-7 text-muted">
          Each project below started with a problem. Here is what it was,
          what I built, and what it's made with.
        </Reveal>
<Vendorly />
<AuditIQ />
<DevBalance />
<Festiva />
      </div>
    </section>
  );
}
