import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";


const ITEMS = [
  {
    n: "01",
    title: "Services",
    text: "Website solutions designed around your business goals.",
    to: "/services",
    cta: "See services",
  },
  {
    n: "02",
    title: "About",
    text: "How I got here, and how I approach the work I do.",
    to: "/about",
    cta: "Read my story",
  },
  {
    n: "03",
    title: "Writing",
    text: "Practical insights on websites, business growth, technology and making better digital decisions.",
    to: "/writing",
    cta: "Read the journal",
  },
];


/** Home page: editorial rows that lead into the other pages. */
export default function Explore() {
  return (
    <section id="explore" className="px-5 md:px-10 lg:px-16 py-16 md:py-24">
      <div className="mx-auto max-w-7xl">
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted">Keep exploring</span>
        <ul className="mt-8 border-t border-line">
          {ITEMS.map((it) => (
            <li key={it.to} className="border-b border-line">
              <Link to={it.to} className="group relative grid items-center gap-3 py-8 md:grid-cols-[5rem_1fr_auto] md:gap-8 md:py-10">
                <span className="font-mono text-xs text-muted">{it.n}</span>
                <div>
                  <h3 className="font-display text-4xl font-semibold tracking-[-0.05em] transition-transform duration-500 group-hover:translate-x-2 md:text-6xl">{it.title}</h3>
                  <p className="mt-2 text-[15px] text-muted">{it.text}</p>
                </div>
                <span className="inline-flex items-center gap-2 text-sm font-medium text-ink">
                  <span className="rounded-full border border-line-strong px-5 py-2.5 transition-colors duration-300 group-hover:border-transparent group-hover:bg-ink group-hover:text-paper">{it.cta}</span>
                  <ArrowUpRight size={16} className="md:hidden" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
