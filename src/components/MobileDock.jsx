import { Link, useLocation } from "react-router-dom";
import { Home, Briefcase, Layers, User, Mail } from "lucide-react";

const ITEMS = [
  { to: "/", label: "Home", icon: Home },
  { to: "/work", label: "Work", icon: Briefcase },
  { to: "/services", label: "Services", icon: Layers },
  { to: "/about", label: "About", icon: User },
];

export default function MobileDock() {
  const { pathname } = useLocation();
  const itemClass = (isActive) =>
    `flex items-center h-11 rounded-full transition-all duration-300 ease-out ${
      isActive ? "bg-violet text-paper px-4 gap-1.5" : "text-paper/60 w-11 justify-center"
    }`;

  return (
    <nav className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 md:hidden" aria-label="Primary">
      <ul className="flex items-center gap-1 rounded-full border border-line-strong/60 bg-ink/95 backdrop-blur-md px-1.5 py-1.5 shadow-[0_8px_24px_rgba(0,0,0,0.25)]">
        {ITEMS.map(({ to, label, icon: Icon }) => {
          const isActive = pathname === to;
          return (
            <li key={to}>
              <Link to={to} aria-current={isActive ? "page" : undefined} aria-label={label} className={itemClass(isActive)}>
                <Icon size={18} strokeWidth={2} />
                {isActive && <span className="font-mono text-[11px] whitespace-nowrap">{label}</span>}
              </Link>
            </li>
          );
        })}
        <li>
          <button
            onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            aria-label="Contact"
            className={itemClass(false)}
          >
            <Mail size={18} strokeWidth={2} />
          </button>
        </li>
      </ul>
    </nav>
  );
}
