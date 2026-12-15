import { motion } from "framer-motion";
import { LineReveal, Reveal } from "./ui/Reveal.jsx";

const STORY = [
  {
    when: "January 2025",
    title: "Started learning by building",
    text: "I began learning web development independently through YouTube tutorials, documentation, and hands-on practice. I learned by building projects, making mistakes, and improving with each attempt.",
  },
  {
    when: "2025 · 100 level",
    title: "My first hackathon",
    text: "My first hackathon ended with a fourth-place finish. It introduced me to collaborative problem-solving and building under pressure, while motivating me to keep improving through practical projects.",
  },
  {
    when: "2026 · 200 level",
    title: "Led a team to first place",
    text: "I led a team that built CampusMind AI, an AI-powered campus assistant designed to help students access university information, get study support, plan their day, and organize their timetables. We represented our university against two other universities and secured first place.",
  },
  {
    when: "2026 · GSI Buildathon",
    title: "Explored permanent storage and Web3",
    text: "Our team developed a journal publishing workflow that helps journalists publish their work and make it available for indexing, with permanent storage as part of the solution. I worked on the database and storage integration using Arweave-related technology. We finished in second place, and the experience introduced me to Web3 infrastructure.",
  },
  {
    when: "October 2026 · BMONI × TINC Hackathon",
    title: "Building financial tools for students",
    text: "Our team built Zuko, a student finance application for tracking transactions, managing budgets, and working toward financial goals. I handled Supabase integration, authentication, transaction handling, and financial calculations, connecting the application's logic with the data behind its core features.",
  },
  {
    when: "November 2026 · Hack Global",
    title: "Building AI-powered flood prediction tools",
    text: "Our team developed FloodGuard AI, a community-focused platform for identifying flood risks, reporting hazards, and receiving early warnings. I worked on the Supabase database architecture, authentication, backend APIs, hazard reporting, admin verification, and location data integration.",
  },
  {
    when: "Now",
    title: "Building beyond tutorials",
    text: "Today, I apply what I've learned to client websites, digital products, and applications that solve practical problems. My work includes business websites, tools for online vendors, and website auditing applications. I focus on understanding the problem, choosing the right approach, and building solutions that deliver practical value.",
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
              I’m a web developer focused on building websites and applications
              that solve practical problems. I combine thoughtful
              problem-solving, user-focused design, and modern web technologies
              to create digital experiences that are useful, clear, and built
              with purpose.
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
