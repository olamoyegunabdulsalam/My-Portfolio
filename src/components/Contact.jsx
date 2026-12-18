import { Link, useLocation } from "react-router-dom";
import { ArrowUpRight, Mail } from "lucide-react";
import Magnetic from "./ui/Magnetic.jsx";
import { LineReveal, Reveal } from "./ui/Reveal.jsx";
import { SocialRow } from "./ui/SocialIcons.jsx";

const EMAIL = "olamoyegunabdulsalam59@gmail.com";
const FOOT_LINKS = [
  ["Home", "/"],
  ["Work", "/work"],
  ["Services", "/services"],
  ["About", "/about"],
  ["Writing", "/writing"],
  ["Contact", "/contact"],
];

export default function Contact() {
  // On /contact the page itself is the call to action, so only the footer shows.
  const onContactPage = useLocation().pathname === "/contact";

  return (
    <section
      id="contact"
      className={`px-4 md:px-6 pb-10 max-w-[1400px] mx-auto ${onContactPage ? "pt-6 md:pt-10" : "pt-16 md:pt-24"}`}
    >
      {/* Final CTA: the dark frame echoes the hero's rounded-3xl card */}
      {!onContactPage && (
      <div className="relative overflow-hidden rounded-3xl bg-ink text-paper px-6 py-16 md:px-14 md:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              "radial-gradient(circle at 80% 15%, rgba(109,40,217,0.4), transparent 50%), radial-gradient(circle at 10% 90%, rgba(15,107,79,0.3), transparent 50%)",
          }}
        />
        <div className="relative">
          <LineReveal
            lines={[
              "Have a business",
              "goal?",
              ["Let's build the right", "text-paper/45"],
              ["website for it.", "text-paper/45"],
            ]}
            className="font-display text-[2.6rem] font-semibold leading-[0.95] tracking-[-0.055em] sm:text-6xl md:text-7xl lg:text-[7rem]"
          />
          <Reveal
            delay={0.2}
            className="mt-8 max-w-md text-[15px] leading-7 text-paper/70 md:text-base"
          >
            Whether you need a website to establish your business online,
            communicate your expertise or attract more enquiries, let's discuss
            what would work best for your goals.
          </Reveal>
          <Reveal
            delay={0.3}
            className="mt-10 flex flex-wrap items-center gap-5"
          >
            <Magnetic>
              <Link
                to="/contact"
                className="group inline-flex items-center gap-2 rounded-full bg-paper px-7 py-4 text-sm font-medium text-ink transition-opacity hover:opacity-90"
              >
                Start a project
                <ArrowUpRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            </Magnetic>
            <a
              href={`mailto:${EMAIL}`}
              className="inline-flex items-center gap-2 border-b border-paper/40 pb-0.5 text-sm font-medium text-paper transition-colors hover:border-paper"
            >
              <Mail size={15} />
              Send an email
            </a>
          </Reveal>
        </div>
      </div>
      )}

      <footer className="mt-14 grid gap-10 border-t border-line pt-8 md:grid-cols-12">
        <div className="md:col-span-5">
          <span className="block font-display font-semibold tracking-[-0.02em] text-ink">
            Abdulsalam
          </span>
          <span className="block font-mono text-[11px] text-muted mt-1">
            Web Developer
          </span>
          <p className="mt-4 max-w-xs text-sm leading-6 text-muted">
            Building websites that help coaches, consultants and professional
            firms communicate their value, build trust and attract potential
            clients.
          </p>
          <span className="mt-5 inline-flex items-center gap-2 font-mono text-[11px] text-ink-soft">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-violet opacity-60" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-violet" />
            </span>
            Available for new projects
          </span>
        </div>
        <nav aria-label="Footer" className="md:col-span-3">
          <ul className="space-y-2">
            {FOOT_LINKS.map(([label, to]) => (
              <li key={to}>
                <Link
                  to={to}
                  className="text-sm text-ink-soft hover:text-ink transition-colors"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="md:col-span-4 md:text-right">
          <SocialRow
            className="gap-4 md:justify-end"
            iconClassName="text-ink-soft hover:text-ink transition-colors"
          />
          <a
            href={`mailto:${EMAIL}`}
            className="mt-4 block break-all font-mono text-[11px] text-muted hover:text-ink transition-colors"
          >
            {EMAIL}
          </a>
          <span className="mt-4 block font-mono text-[11px] text-muted">
            Based in Nigeria
          </span>
        </div>
      </footer>
    </section>
  );
}
