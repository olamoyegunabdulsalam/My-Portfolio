import { motion } from "framer-motion";
import { LineReveal, Reveal } from "./ui/Reveal.jsx";

const STORY = [
  {
    when: "January 2025",
    title: "Started learning by building",
    text: "I started learning web development independently through YouTube tutorials, documentation, and hands-on practice. Rather than waiting until I felt ready, I kept building and learning from what didn't work.",
  },
  {
    when: "2025 · 100 level",
    title: "My first hackathon",
    text: "My first hackathon ended with a fourth-place finish. It gave me an early taste of building under pressure and showed me there was more to learn. I kept going, focusing on improving through practical projects rather than waiting until I knew everything.",
  },
  {
    when: "2026 · 200 level",
    title: "Led a team to first place",
    text: "I led a team that built CampusMind AI, an AI-powered campus assistant designed to help students find university information, get study support, plan their day, and organize their timetables. We represented our university against two other universities and finished in first place.",
  },
  {
    when: "2026 · GSI Buildathon",
    title: "Explored permanent storage and Web3",
    text: "Our team built a journal publishing workflow that helps journalists publish their work and make it available for indexing, with permanent storage as part of the solution. I worked on the database and storage side, using Arweave-related technology. The experience introduced me to Web3 and gave me a deeper appreciation for the infrastructure behind applications. Our team finished in second place.",
  },
  {
    when: "October 2026 · BMONI × TINC Hackathon",
    title: "Building financial tools for students",
    text: "Zuko is a student finance application designed to help students track transactions, manage budgets, and work toward financial goals. I worked on the Supabase integration, authentication, transaction handling, and financial calculations. The project gave me practical experience connecting application logic with the data and financial workflows users rely on.",
  },
  {
    when: "November 2026 · Hack Global, hosted by Polaris School of Technology.",
    title: "Building AI-powered flood prediction and early-warning tools",
    text: "FloodGuard AI is a community-focused flood prediction and early-warning platform designed to help residents identify flood risks, report hazards, and receive timely alerts. I worked on the Supabase database architecture, authentication, backend APIs, hazard reporting workflows, admin verification, and location data integration. The project gave me practical experience building backend infrastructure for a real-world problem involving geospatial data, community reports, and risk monitoring.",
  },
  {
    when: "Now",
    title: "Building beyond tutorials",
    text: "Today, I'm applying what I've learned to real products, client websites, and applications that solve practical problems. From building tools for online vendors to auditing websites and developing business websites, my focus is on understanding the problem, making thoughtful technical decisions, and creating something useful.",
  },
];

export default function About() {
  return (
    <section id="about" className="px-5 md:px-10 lg:px-16 py-24 md:py-32">
      <div className="mx-auto max-w-7xl grid gap-14 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
              About
            </span>
            <LineReveal
              lines={[
                "Understand the",
                "problem first.",
                ["Then build.", "text-muted"],
              ]}
              className="mt-4 font-display text-5xl font-semibold leading-[0.95] tracking-[-0.055em] md:text-6xl lg:text-7xl"
            />
            <Reveal
              delay={0.1}
              className="mt-8 max-w-sm text-[15px] leading-7 text-ink-soft"
            >
              I build websites and applications with a focus on the problem
              behind the product. That means understanding what people need,
              making the experience clear, and building solutions that work
              beyond the initial launch.
            </Reveal>
          </div>
        </div>

        <ol className="relative lg:col-span-7 ml-1">
          <span
            aria-hidden="true"
            className="absolute left-[11px] top-3 bottom-3 w-px bg-line"
          />
          {STORY.map((s, i) => (
            <motion.li
              key={s.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="relative pl-12 pb-12 last:pb-0"
            >
              <span
                aria-hidden="true"
                className={`absolute left-0 top-1 h-6 w-6 rounded-full border bg-paper flex items-center justify-center ${i === STORY.length - 1 ? "border-violet" : "border-line-strong"}`}
              >
                <span
                  className={`h-2 w-2 rounded-full ${i === STORY.length - 1 ? "bg-violet" : "bg-line-strong"}`}
                />
              </span>
              <span className="font-mono text-[11px] text-muted">{s.when}</span>
              <h3 className="mt-1 font-display text-2xl md:text-3xl font-semibold tracking-[-0.035em]">
                {s.title}
              </h3>
              <p className="mt-2 max-w-lg text-[15px] leading-7 text-ink-soft">
                {s.text}
              </p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
