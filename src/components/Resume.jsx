import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import SectionHeading from "./ui/SectionHeading.jsx";

const EXPERIENCE = [
  {
    range: "2025 — Present",
    role: "Independent Web Developer",
    detail:
      "Building business websites, web applications, and digital products. Current projects include Vendorly, AuditIQ, and DevBalance, alongside websites developed for clients.",
  },
];

export default function Resume() {
  return (
    <section
      id="resume"
      className="relative overflow-hidden px-5 md:px-10 lg:px-16 py-12 md:py-15"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="EXPERIENCE"
          lead="Where I've"
          trail="been building."
          align="left"
        />

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
              Experience
            </span>

            <div className="mt-4 border-t border-line">
              {EXPERIENCE.map((e) => (
                <div key={e.role} className="py-6 border-b border-line">
                  <span className="font-mono text-xs text-muted">
                    {e.range}
                  </span>

                  <h3 className="text-2xl font-semibold tracking-[-0.03em] text-ink mt-1">
                    {e.role}
                  </h3>

                  <p className="mt-2 max-w-lg text-[15px] leading-7 text-muted">
                    {e.detail}
                  </p>
                </div>
              ))}
            </div>

            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted mt-12 block">
              Education
            </span>

            <div className="mt-4 border-t border-line">
              <div className="py-6">
                <span className="font-mono text-xs text-muted">
                  In progress
                </span>

                <h3 className="text-2xl font-semibold tracking-[-0.03em] text-ink mt-1">
                  KolaDaisi University, Ibadan
                </h3>

                <p className="mt-2 text-[15px] leading-7 text-muted">
                  B.Sc. Computer Science
                </p>
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{
              duration: 0.6,
              delay: 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="lg:col-span-5"
          >
            <p className="max-w-md text-[15px] leading-7 text-muted">
              I'm open to web development opportunities and projects where I can
              contribute to building useful digital products, solving practical
              problems, and creating meaningful user experiences.
            </p>

            <p className="mt-5 max-w-md text-[15px] leading-7 text-muted">
              <span className="font-medium text-ink">
                Looking to work with me?
              </span>{" "}
              Share some details about your project or opportunity, and let's
              discuss how I can contribute.
            </p>

            <a
              href="/resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="group mt-8 inline-flex items-center gap-1.5 text-sm font-medium text-ink"
            >
              <span className="relative">
                View resume
                <span className="absolute left-0 -bottom-0.5 h-px w-full bg-ink scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100" />
              </span>

              <ArrowUpRight
                size={15}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
