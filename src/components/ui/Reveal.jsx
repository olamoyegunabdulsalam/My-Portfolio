import { motion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1];

/** Fade + rise once when scrolled into view. Used sparingly. */
export function Reveal({ children, delay = 0, y = 24, className = "", as = "div" }) {
  const Tag = motion[as];
  return (
    <Tag
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay, ease: EASE }}
      className={className}
    >
      {children}
    </Tag>
  );
}

/**
 * Headline whose lines slide up out of a mask, one after another.
 * lines: array of strings or [text, className] pairs (for muted trailing lines).
 */
export function LineReveal({ lines, as = "h2", className = "" }) {
  const Tag = motion[as];
  return (
    <Tag
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      transition={{ staggerChildren: 0.09 }}
      className={className}
    >
      {lines.map((line, i) => {
        const [text, cls = ""] = Array.isArray(line) ? line : [line];
        return (
          <span key={i} className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
            <motion.span
              variants={{ hidden: { y: "105%" }, show: { y: 0 } }}
              transition={{ duration: 0.8, ease: EASE }}
              className={`block ${cls}`}
            >
              {text}
            </motion.span>
          </span>
        );
      })}
    </Tag>
  );
}
