import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { LineReveal } from "./ui/Reveal.jsx";


const STAGES = [
  {
    n: "01",
    title: "Understand",
    text: "Learn about your business, the people you want to reach, your services and what you want your website to achieve.",
  },
  {
    n: "02",
    title: "Plan",
    text: "Shape the website's structure, messaging and features around your business goals and what potential clients need to know.",
  },
  {
    n: "03",
    title: "Build",
    text: "Design and develop a professional, responsive website that communicates your value and makes it easy for visitors to take action.",
  },
  {
    n: "04",
    title: "Improve",
    text: "Launch your website, review how it performs and identify opportunities to make the experience better.",
  },
];


function Heading() {
  return (
    <>
      <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
        How I work
      </span>
      <LineReveal
        lines={["From business", "problem to", ["digital solution.", "text-muted"]]}
        className="mt-4 font-display text-5xl font-semibold leading-[0.95] tracking-[-0.055em] md:text-7xl"
      />
    </>
  );
}

/* Desktop: the page pins and the stages travel sideways as you scroll. */
function Pinned() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], ["0vw", "-125vw"]);
  const bar = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div ref={ref} className="relative hidden lg:block h-[320vh]">
      <div className="sticky top-0 h-screen min-h-[620px] overflow-hidden">
        <motion.div style={{ x }} className="flex h-full items-center pl-[6vw] will-change-transform">
          <div className="w-[44vw] shrink-0 mr-[3vw] pr-[4vw]">
            <Heading />
          </div>
          {STAGES.map((s) => (
            <article
              key={s.n}
              className="relative w-[40vw] shrink-0 mr-[3vw] h-[56vh] min-h-[380px] rounded-[2.5rem] border border-line bg-paper-raised/60 p-10 flex flex-col justify-between overflow-hidden"
            >
              <span className="font-display text-[11vw] xl:text-[10rem] leading-none font-semibold tracking-[-0.06em] text-outline">
                {s.n}
              </span>
              <div>
                <h3 className="font-display text-4xl font-semibold tracking-[-0.04em]">
                  {s.title}
                </h3>
                <p className="mt-3 max-w-sm text-base leading-7 text-ink-soft">{s.text}</p>
              </div>
            </article>
          ))}
        </motion.div>

        {/* progress rail */}
        <div className="absolute bottom-10 left-[6vw] right-[6vw] flex items-center gap-4">
          <span className="font-mono text-[11px] text-muted">01</span>
          <div className="relative h-px flex-1 bg-line">
            <motion.div
              style={{ scaleX: bar }}
              className="absolute inset-0 origin-left gradient-cta"
            />
          </div>
          <span className="font-mono text-[11px] text-muted">04</span>
        </div>
      </div>
    </div>
  );
}

/* Mobile / tablet: a vertical sequence with a connecting rail. */
function Stacked() {
  return (
    <div className="lg:hidden px-4 md:px-6 max-w-[1400px] mx-auto py-20">
      <Heading />
      <ol className="relative mt-14 ml-1">
        <span aria-hidden="true" className="absolute left-[11px] top-3 bottom-3 w-px bg-line" />
        {STAGES.map((s) => (
          <motion.li
            key={s.n}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="relative pl-12 pb-12 last:pb-0"
          >
            <span aria-hidden="true" className="absolute left-0 top-3 h-6 w-6 rounded-full border border-line-strong bg-paper flex items-center justify-center">
              <span className="h-2 w-2 rounded-full bg-violet" />
            </span>
            <span className="font-display text-7xl leading-none font-semibold tracking-[-0.06em] text-outline">
              {s.n}
            </span>
            <h3 className="mt-2 font-display text-3xl font-semibold tracking-[-0.04em]">
              {s.title}
            </h3>
            <p className="mt-2 max-w-sm text-[15px] leading-7 text-ink-soft">{s.text}</p>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}

/* Home page: a short, non-pinned version of the same four stages. */
function Compact() {
  return (
    <div className="px-4 md:px-6 max-w-[1400px] mx-auto py-20 md:py-28">
      <Heading />
      <ol className="mt-12 grid gap-4 md:mt-16 md:grid-cols-2 lg:grid-cols-4">
        {STAGES.map((s, i) => (
          <motion.li
            key={s.n}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="flex min-h-[18rem] flex-col justify-between rounded-[2rem] border border-line p-7"
          >
            <span className="font-display text-7xl leading-none font-semibold tracking-[-0.06em] text-outline">
              {s.n}
            </span>
            <div>
              <h3 className="font-display text-3xl font-semibold tracking-[-0.04em]">{s.title}</h3>
              <p className="mt-2 text-[15px] leading-7 text-ink-soft">{s.text}</p>
            </div>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}

export default function Approach({ compact = false }) {
  if (compact) {
    return (
      <section id="approach" aria-label="How I work">
        <Compact />
      </section>
    );
  }
  return (
    <section id="approach" aria-label="How I work">
      <Pinned />
      <Stacked />
    </section>
  );
}
