import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "./ui/Reveal.jsx";
import Magnetic from "./ui/Magnetic.jsx";
import ContactModal from "./ContactModal.jsx";
import { TOOLS } from "./ui/TechIcons.jsx";


const SERVICES = [

{
  n: "01",
  title: "Business websites",
  text: "Professional websites for coaches, consultants and growing businesses, built with WordPress or custom code to communicate their expertise, build credibility and attract potential clients.",
  tech: ["WordPress", "React", "Tailwind CSS", "HTML", "CSS"],
},
  {
    n: "02",
    title: "Web applications",
    text: "Custom web applications that help businesses manage processes, serve customers and deliver digital services more effectively.",
    tech: [
      "React",
      "Node.js",
      "Express",
      "Supabase",
      "PostgreSQL",
      "REST APIs",
    ],
  },
  {
    n: "03",
    title: "Landing pages",
    text: "Purpose-built pages that present a specific service, product or offer clearly and guide visitors towards taking action.",
    tech: ["React", "JavaScript", "Tailwind CSS"],
  },
  {
    n: "04",
    title: "Website improvement",
    text: "Improvements to existing websites, covering speed, search visibility, accessibility, usability and the overall visitor experience.",
    tech: ["JavaScript", "React", "PageSpeed"],
  },
];


export default function Services() {
  const [open, setOpen] = useState(false);
  const names = TOOLS.map((t) => t.name);

  return (
    <section id="services" className="py-24 md:py-36">
      <div className="px-5 md:px-10 lg:px-16">
        <div className="mx-auto max-w-7xl grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
                Services
              </span>
              <h2 className="mt-4 font-display text-5xl font-semibold leading-[0.95] tracking-[-0.055em] md:text-6xl">
                What I can build
                <span className="text-muted"> for you.</span>
              </h2>
              <Reveal
                delay={0.1}
                className="mt-8 max-w-xs text-[15px] leading-7 text-muted"
              >
                The technology is there to serve the goal. Each service starts
                with what your business needs the site to do.
              </Reveal>
              <Reveal delay={0.15} className="mt-8">
                <Magnetic>
                  <button
                    onClick={() => setOpen(true)}
                    className="gradient-cta inline-flex items-center gap-2 text-paper px-6 py-3.5 text-sm font-medium rounded-full hover:opacity-90 transition-opacity"
                  >
                    Start a project
                    <ArrowUpRight size={16} />
                  </button>
                </Magnetic>
              </Reveal>
            </div>
          </div>

          <ul className="lg:col-span-8 border-t border-line">
            {SERVICES.map((s, i) => (
              <motion.li
                key={s.n}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.7,
                  delay: i * 0.04,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative border-b border-line py-9 md:py-12"
              >
                {/* accent underline that draws in on hover */}
                <span className="absolute left-0 -bottom-px h-px w-full origin-left scale-x-0 gradient-cta transition-transform duration-500 group-hover:scale-x-100" />
                <div className="grid gap-5 md:grid-cols-[5rem_1fr] md:gap-8">
                  <span className="font-mono text-xs text-muted pt-2">
                    {s.n}
                  </span>
                  <div>
                    <h3 className="font-display text-4xl md:text-6xl font-semibold tracking-[-0.05em] leading-none transition-transform duration-500 group-hover:translate-x-2">
                      {s.title}
                    </h3>
                    <p className="mt-5 max-w-lg text-[15px] leading-7 text-ink-soft md:text-base">
                      {s.text}
                    </p>
                    <ul
                      className="mt-6 flex flex-wrap gap-2"
                      aria-label={`${s.title} technologies`}
                    >
                      {s.tech.map((t) => (
                        <li
                          key={t}
                          className="rounded-full border border-line px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-muted"
                        >
                          {t}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>

      {/* Stack marquee — supporting information, not the pitch */}
      <div
        className="marquee mt-24 md:mt-32 overflow-hidden border-y border-line py-6"
        aria-label={`Technologies I work with: ${names.join(", ")}`}
      >
        <div
          className="marquee-track"
          style={{ "--marquee-dur": "38s" }}
          aria-hidden="true"
        >
          {[...TOOLS, ...TOOLS].map(({ name, color, Icon }, i) => (
            <span key={i} title={name} className="mx-6 shrink-0 md:mx-10">
              <Icon className="h-10 w-10 md:h-14 md:w-14" style={{ color }} />
            </span>
          ))}
        </div>
      </div>
      <ContactModal open={open} onClose={() => setOpen(false)} />
    </section>
  );
}
