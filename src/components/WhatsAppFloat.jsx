import { WhatsAppIcon } from "./ui/SocialIcons.jsx";
import { whatsappLink } from "../lib/contact.js";

export default function WhatsAppFloat() {
  return (
    // group wraps both the tooltip and the link so the tooltip can react
    // to hovering either one; positioning lives here, not on the <a>.
    <div className="group fixed bottom-24 right-4 md:bottom-6 md:right-6 z-30">
      {/* Tooltip shows on hover/focus, hidden otherwise. On touch
          devices there's no hover, so a tap just opens WhatsApp directly. */}
      <span
        role="tooltip"
        className="pointer-events-none absolute right-full top-1/2 -translate-y-1/2 mr-3 whitespace-nowrap rounded-full bg-ink px-3 py-1.5 font-mono text-[11px] text-paper opacity-0 translate-x-1 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0 group-focus-within:opacity-100 group-focus-within:translate-x-0"
      >
        Chat me on WhatsApp
      </span>

      <a
        href={whatsappLink()}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat me on WhatsApp"
        className="h-13 w-13 md:h-14 md:w-14 flex items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_24px_rgba(37,211,102,0.4)] hover:brightness-95 transition"
      >
        <WhatsAppIcon size={28} />
      </a>
    </div>
  );
}
