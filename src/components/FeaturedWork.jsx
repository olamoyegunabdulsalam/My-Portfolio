import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import Magnetic from "./ui/Magnetic.jsx";
import { LineReveal, Reveal } from "./ui/Reveal.jsx";

/** Home-page teaser: one project, with a path to the full case studies. */
export default function FeaturedWork() {
  return (
    <section
      id="featured"
      className="px-4 md:px-6 max-w-[1400px] mx-auto py-16 md:py-24"
    >
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
          Featured project
        </span>
        <Link
          to="/work"
          className="inline-flex items-center gap-2 border-b border-ink/30 pb-0.5 text-sm font-medium transition-colors hover:border-ink"
        >
          All projects <ArrowUpRight size={15} />
        </Link>
      </div>

      <div className="grid items-center gap-10 rounded-[2.5rem] border border-line p-6 md:p-12 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-6">
          <LineReveal
            as="h2"
            lines={["Sell on social.", ["Own your catalog.", "text-muted"]]}
            className="font-display text-5xl font-semibold leading-[0.95] tracking-[-0.055em] md:text-6xl lg:text-7xl"
          />
          <Reveal
            delay={0.1}
            className="mt-8 max-w-md space-y-4 text-[15px] leading-7 text-ink-soft"
          >
            <p>
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                Problem
              </span>
              <br />
              Social media vendors often manage their businesses through posts,
              DMs, and WhatsApp conversations. Customers have to ask for product
              pictures, prices, and availability individually, while sellers
              repeatedly share the same information and struggle to keep their
              products organized.
            </p>

            <p>
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                Solution
              </span>
              <br />
              Vendorly gives social media sellers a dedicated, shareable
              storefront where customers can browse products, explore
              collections, and place orders directly through WhatsApp. It also
              includes AI-powered campaign generation that helps sellers create
              promotional flyers, captions, and hashtags for their products,
              making it easier to showcase what they sell and bring their
              products to more potential customers.
            </p>
          </Reveal>
          <Reveal
            delay={0.2}
            className="mt-8 flex flex-wrap items-center gap-5"
          >
            <Magnetic>
              <Link
                to="/work#vendorly"
                className="group gradient-cta inline-flex items-center gap-2 rounded-full px-7 py-4 text-sm font-medium text-paper transition-opacity hover:opacity-90"
              >
                Read the case study
                <ArrowUpRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            </Magnetic>
            <Link
              to="/work"
              className="border-b border-ink/30 pb-0.5 text-sm font-medium transition-colors hover:border-ink"
            >
              See all work
            </Link>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="lg:col-span-6">
          <div className="overflow-hidden rounded-2xl border border-line-strong/70 bg-paper-raised shadow-[0_30px_60px_-30px_rgba(21,23,26,0.35)] lg:rotate-[1.5deg]">
            <div
              className="flex items-center gap-1.5 border-b border-line bg-paper px-4 py-2.5"
              aria-hidden="true"
            >
              <span className="h-2 w-2 rounded-full bg-line-strong" />
              <span className="h-2 w-2 rounded-full bg-line-strong" />
              <span className="h-2 w-2 rounded-full bg-line-strong" />
            </div>
            <img
              src="/vendorly.png"
              alt="Vendorly landing page showing a storefront and a WhatsApp order conversation"
              width="1344"
              height="642"
              loading="lazy"
              decoding="async"
              className="w-full"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
