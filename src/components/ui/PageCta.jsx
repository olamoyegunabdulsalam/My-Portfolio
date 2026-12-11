import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import Magnetic from "./Magnetic.jsx";
import { LineReveal } from "./Reveal.jsx";

/**
 * Closing band for a page: points the visitor to the next place to go.
 * lines: headline lines (last one renders muted).
 */
export default function PageCta({ eyebrow = "Next", lines, to, label, secondary }) {
  return (
    <section className="px-4 md:px-6 max-w-[1400px] mx-auto py-16 md:py-24">
      <div className="rounded-[2.5rem] border border-line-strong px-6 py-12 md:px-14 md:py-16">
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted">{eyebrow}</span>
        <div className="mt-4 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <LineReveal
            lines={lines.map((l, i) => (i === lines.length - 1 ? [l, "text-muted"] : l))}
            className="font-display text-4xl font-semibold leading-[0.98] tracking-[-0.05em] md:text-6xl lg:text-7xl"
          />
          <div className="flex flex-wrap items-center gap-5">
            <Magnetic>
              <Link
                to={to}
                className="group gradient-cta inline-flex items-center gap-2 rounded-full px-7 py-4 text-sm font-medium text-paper transition-opacity hover:opacity-90"
              >
                {label}
                <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </Magnetic>
            {secondary && (
              <Link to={secondary.to} className="border-b border-ink/30 pb-0.5 text-sm font-medium text-ink transition-colors hover:border-ink">
                {secondary.label}
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
