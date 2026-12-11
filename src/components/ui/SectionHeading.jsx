import { LineReveal } from "./Reveal.jsx";

/**
 * Shared section heading. Eyebrow label, then a large display heading where
 * the lead is full ink and the trailing phrase is muted (same pattern as the
 * original site, now set in the display face used by the hero).
 */
export default function SectionHeading({
  eyebrow,
  lead,
  trail,
  align = "left",
  maxWidth = "max-w-4xl",
}) {
  const right = align === "right";
  return (
    <div className={`mb-14 md:mb-20 flex ${right ? "justify-end" : "justify-start"}`}>
      <div className={right ? "text-right" : "text-left"}>
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
          {eyebrow}
        </span>
        <LineReveal
          lines={[lead, [trail, "text-muted"]]}
          className={`${maxWidth} mt-4 font-display text-5xl font-semibold leading-[0.95] tracking-[-0.055em] text-ink md:text-7xl lg:text-8xl ${right ? "ml-auto" : ""}`}
        />
      </div>
    </div>
  );
}
