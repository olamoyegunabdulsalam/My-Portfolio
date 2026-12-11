import { motion } from "framer-motion";

const PALETTE = ["bg-accent/90", "bg-violet/90", "bg-signal/90"];

// Deterministic (not random) so layout doesn't jump between renders, but
// varied enough that each ball's drift looks independent of the others.
function spotFor(i) {
  const top = 12 + ((i * 31) % 58);
  const left = 8 + ((i * 47) % 66);
  return { top: `${top}%`, left: `${left}%` };
}
function driftFor(i) {
  return {
    "--drift-x": `${6 + (i % 3) * 3}px`,
    "--drift-y": `${-(5 + ((i * 2) % 4))}px`,
    "--drift-dur": `${4.5 + (i % 4) * 0.7}s`,
    "--drift-delay": `${(i % 5) * 0.4}s`,
  };
}

/**
 * Small draggable "balls" scattered over a container. Two layers so the
 * autonomous drift (CSS animation, outer wrapper) and user drag (Framer
 * Motion, inner element) don't fight over the same transform:
 * - outer div: positioned + .drift-wrap (idle floating motion)
 * - inner motion.div: drag, constrained to containerRef
 */
export default function FloatingBalls({ labels, containerRef }) {
  return (
    <>
      {labels.map((label, i) => {
        const size = 44 + (i % 3) * 8; // smaller than before (44–60px)
        return (
          <div
            key={label}
            className="drift-wrap"
            style={{
              position: "absolute",
              width: size,
              height: size,
              ...spotFor(i),
              ...driftFor(i),
            }}
          >
            <motion.div
              drag
              dragConstraints={containerRef}
              dragMomentum={false}
              dragElastic={0.15}
              whileDrag={{ scale: 1.15, zIndex: 20, cursor: "grabbing" }}
              whileHover={{ scale: 1.08 }}
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.08, duration: 0.35, ease: "easeOut" }}
              className={`${PALETTE[i % PALETTE.length]} h-full w-full rounded-full backdrop-blur-sm flex items-center justify-center text-center px-1.5 cursor-grab active:cursor-grabbing select-none shadow-lg`}
            >
              <span className="font-mono text-[9px] leading-tight text-paper">
                {label}
              </span>
            </motion.div>
          </div>
        );
      })}
    </>
  );
}
