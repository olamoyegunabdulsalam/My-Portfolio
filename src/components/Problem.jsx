import { motion } from "framer-motion";
import { LineReveal, Reveal } from "./ui/Reveal.jsx";

const PROBLEMS = [
  "Potential clients struggle to understand what your services offer.",
  "Your website doesn't reflect the quality of your work.",
  "Potential clients keep contacting you for information your website should provide.",
  "Visitors struggle with slow loading, confusing navigation or poor mobile experience.",
  "People show interest but don't know how to enquire about your services.",
  "Your business has outgrown its current online presence.",
];

export default function Problem() {
  return (
    <section
      id="problem"
      className="px-4 md:px-6 max-w-[1400px] mx-auto pb-24 md:pb-36"
    >
      <div className="rounded-3xl border border-line px-6 py-12 md:px-12 md:py-20 lg:px-16">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <div className="lg:sticky lg:top-32">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
                How I see your business
              </span>

              <LineReveal
                lines={[
                  "Your website",
                  "should do more",
                  ["than exist.", "text-muted"],
                ]}
                className="mt-4 font-display text-5xl font-semibold leading-[0.95] tracking-[-0.055em] md:text-7xl lg:text-[5.5rem]"
              />

              <Reveal
                delay={0.15}
                className="mt-10 max-w-md space-y-4 text-[15px] leading-7 text-ink-soft md:text-base"
              >
                <p>
                  Your website should do more than display your business online.
                  It should help potential clients understand your services,
                  recognise your expertise and feel confident choosing you.
                </p>

                <p className="text-muted">
                  These are the problems I look for before I write any code.
                </p>
              </Reveal>
            </div>
          </div>

          <ol className="lg:col-span-6 lg:col-start-7 lg:mt-28 border-t border-line">
            {PROBLEMS.map((text, i) => (
              <motion.li
                key={text}
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.6,
                  delay: i * 0.04,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group flex items-baseline gap-5 border-b border-line py-6 md:py-7 md:gap-8"
              >
                <span className="font-display text-3xl md:text-4xl font-semibold tracking-[-0.04em] text-outline transition-colors duration-300 group-hover:text-violet group-hover:[-webkit-text-stroke-color:var(--color-violet)] w-12 md:w-16 shrink-0">
                  {String(i + 1).padStart(2, "0")}
                </span>

                <p className="font-display text-xl md:text-2xl leading-snug tracking-[-0.02em] text-ink transition-transform duration-300 group-hover:translate-x-1.5">
                  {text}
                </p>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
