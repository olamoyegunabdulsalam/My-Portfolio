import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

/**
 * Connected timeline with diamond nodes.
 * - Mobile: single rail on the left (easier to read on narrow screens).
 * - Desktop (md+): centered rail, items alternate left / right.
 * - As you scroll, whichever entry is currently in view lights up its
 *   node — a moving "pointer" down the rail — via IntersectionObserver.
 *
 * items: [{ marker, title, detail, href, hrefLabel }]
 */
export default function Timeline({ items, accentLast = false }) {
  const rootRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(
    accentLast ? items.length - 1 : 0
  );

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const nodes = Array.from(root.querySelectorAll("[data-timeline-index]"));
    if (nodes.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          setActiveIndex(Number(visible[0].target.dataset.timelineIndex));
        }
      },
      // Elements with display:none (the hidden mobile/desktop variant)
      // never intersect, so this safely tracks whichever set is visible.
      { rootMargin: "-35% 0px -45% 0px", threshold: [0, 0.3, 0.6, 1] }
    );

    nodes.forEach((n) => observer.observe(n));
    return () => observer.disconnect();
  }, [items]);

  return (
    <div ref={rootRef}>
      {/* MOBILE — straight left rail */}
      <ol className="relative md:hidden">
        <span aria-hidden="true" className="absolute left-[5px] top-2 bottom-8 w-px bg-line" />
        {items.map((item, i) => (
          <TimelineCard
            key={item.title + i}
            item={item}
            active={i === activeIndex}
            index={i}
            variant="mobile"
          />
        ))}
      </ol>

      {/* DESKTOP — centered rail, alternating left/right */}
      <ol className="relative hidden md:block">
        <span aria-hidden="true" className="absolute left-1/2 -translate-x-1/2 top-2 bottom-8 w-px bg-line" />
        {items.map((item, i) => {
          const side = i % 2 === 0 ? "left" : "right";
          return (
            <TimelineCard
              key={item.title + i}
              item={item}
              active={i === activeIndex}
              index={i}
              variant="desktop"
              side={side}
            />
          );
        })}
      </ol>
    </div>
  );
}

function TimelineCard({ item, active, index, variant, side }) {
  const content = (
    <>
      {item.marker && (
        <span
          className={`block font-mono text-[10px] tracking-wide transition-colors duration-300 ${
            active ? "text-accent" : "text-violet"
          }`}
        >
          {item.marker}
        </span>
      )}
      <h3 className="font-display font-medium text-lg md:text-xl mt-1">{item.title}</h3>
      {item.detail && (
        <p className="text-sm text-ink-soft mt-1.5 leading-relaxed">{item.detail}</p>
      )}
      {item.href ? (
        <a
          href={item.href}
          target="_blank"
          rel="noreferrer"
          className="inline-block mt-2 text-sm font-medium border-b border-ink/30 pb-0.5 hover:border-ink"
        >
          {item.hrefLabel || "View site"}
        </a>
      ) : item.hrefLabel ? (
        <span className="inline-block mt-2 text-xs font-mono text-muted">{item.hrefLabel}</span>
      ) : null}
    </>
  );

  if (variant === "mobile") {
    return (
      <motion.li
        data-timeline-index={index}
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.35, ease: "easeOut", delay: index * 0.05 }}
        className="relative pl-7 pb-8 last:pb-0"
      >
        <motion.span
          aria-hidden="true"
          animate={{ scale: active ? 1.35 : 1 }}
          transition={{ duration: 0.25 }}
          className={`absolute left-0 top-1.5 h-2.5 w-2.5 rotate-45 border ${
            active ? "bg-accent border-accent" : "bg-paper border-line-strong"
          }`}
        />
        {content}
      </motion.li>
    );
  }

  const isLeft = side === "left";
  return (
    <motion.li
      data-timeline-index={index}
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.35, ease: "easeOut", delay: index * 0.05 }}
      className="relative flex items-start pb-12 last:pb-0"
    >
      <div className="w-1/2 pr-10 text-right">{isLeft && content}</div>
      <motion.span
        aria-hidden="true"
        animate={{ scale: active ? 1.35 : 1 }}
        transition={{ duration: 0.25 }}
        className={`absolute left-1/2 -translate-x-1/2 top-1.5 h-3 w-3 rotate-45 border-2 ${
          active ? "bg-accent border-accent" : "bg-paper border-line-strong"
        }`}
      />
      <div className="w-1/2 pl-10 text-left">{!isLeft && content}</div>
    </motion.li>
  );
}