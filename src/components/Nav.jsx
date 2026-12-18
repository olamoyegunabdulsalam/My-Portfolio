import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link, useLocation } from "react-router-dom";

const LINKS = [
  { to: "/work", label: "Work" },
  { to: "/services", label: "Services" },
  { to: "/about", label: "About" },
  { to: "/writing", label: "Writing" },
];

export default function Nav() {
  const { pathname } = useLocation();
  const isActive = (to) => pathname === to || pathname.startsWith(`${to}/`);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
         {/* Mobile only: logo bar (desktop uses the floating nav below) */}
      <header className="fixed top-0 left-0 right-0 z-40 md:hidden border-b border-line bg-paper/90 backdrop-blur-md">
        <div className="flex h-16 items-center px-4">
          <Link to="/" aria-label="Build With Abdul - Home">
            <img
              src="/build-with-abdul-wordmark-dark.webp"
              alt="Build With Abdul"
              className="w-32 h-auto object-contain"
            />
          </Link>
        </div>
      </header>
      
      {/* Desktop */}
    <header className="fixed top-0 left-0 right-0 z-40 hidden md:block pointer-events-none">
      <div className="mx-auto max-w-[1400px] px-8 pt-5 flex justify-center">
        <motion.nav
          aria-label="Primary"
          animate={{ maxWidth: scrolled ? 760 : 1400 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className={`pointer-events-auto w-full flex items-center justify-between gap-6 border rounded-full backdrop-blur-md transition-[background-color,border-color,padding,box-shadow] duration-500 ${
            scrolled
              ? "border-line-strong/70 bg-paper/85 px-3 py-2 pl-5 shadow-[0_10px_30px_rgba(21,23,26,0.08)]"
              : "border-line bg-paper/90 px-5 py-3"
          }`}
        >
          <Link
            to="/"
            className="flex items-center shrink-0"
            aria-label="Build With Abdul - Home"
          >
            <img
              src="/build-with-abdul-wordmark-dark.webp"
              alt="Build With Abdul"
              className="w-36 lg:w-44 h-auto object-contain"
            />
          </Link>

          <ul className="flex items-center gap-5 lg:gap-6">
            {LINKS.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  aria-current={pathname === link.to ? "page" : undefined}
                  className={`relative font-mono text-[11px] uppercase tracking-[0.1em] transition-colors ${
                    pathname === link.to
                      ? "text-ink"
                      : "text-ink-soft hover:text-ink"
                  }`}
                >
                  {link.label}
                  {pathname === link.to && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute -bottom-1 left-0 right-0 h-px bg-violet"
                    />
                  )}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-4">
            {!scrolled && (
              <span className="hidden xl:flex items-center gap-2 font-mono text-[11px] text-ink-soft">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-violet opacity-60" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-violet" />
                </span>
                Available for new projects
              </span>
            )}
            <Link
              to="/contact"
              className="gradient-cta text-paper text-[13px] font-medium rounded-full px-5 py-2.5 hover:opacity-90 transition-opacity"
            >
              Start a project
            </Link>
          </div>
        </motion.nav>
      </div>
    </header>
    </>
  );
}
