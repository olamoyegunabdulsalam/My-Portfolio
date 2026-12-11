import { useRef } from "react";
import { motion } from "framer-motion";
import { TOOLS } from "./ui/TechIcons.jsx";

function driftFor(i) {
  return {
    "--drift-x": `${4 + (i % 3) * 2}px`,
    "--drift-y": `${-(3 + ((i * 2) % 3))}px`,
    "--drift-dur": `${5 + (i % 4) * 0.6}s`,
    "--drift-delay": `${(i % 5) * 0.3}s`,
  };
}

export default function Toolbox() {
  const containerRef = useRef(null);

  return (
    <section className="py-20 md:py-24 px-6 md:px-8 max-w-[1400px] mx-auto">
      <div className="mb-20 ">
        <div className="text-left">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
            SKILLS
          </span>

          <h2 className="max-w-4xl text-5xl font-semibold leading-[0.95] tracking-[-0.055em] text-ink md:text-7xl lg:text-8xl">
            What I 
            <span className="text-muted"> build with</span>
          </h2>
        </div>
      </div>

      <div
        ref={containerRef}
        className="relative border border-line rounded-2xl p-6 md:p-8 overflow-hidden"
      >
        <div className="flex flex-wrap gap-3">
          {TOOLS.map(({ name, color, Icon }, i) => (
            <div key={name} className="drift-wrap" style={driftFor(i)}>
              <motion.span
                drag
                dragConstraints={containerRef}
                dragMomentum={false}
                dragElastic={0.15}
                whileDrag={{ scale: 1.08, cursor: "grabbing", zIndex: 10 }}
                whileHover={{ y: -2 }}
                className="select-none flex items-center gap-2 font-mono text-xs md:text-sm px-4 py-2.5 rounded-full border border-line-strong bg-paper cursor-grab active:cursor-grabbing"
              >
                <span
                  className="flex items-center justify-center h-5 w-5 rounded-full"
                  style={{ backgroundColor: `${color}1a` }}
                >
                  <Icon size={12} style={{ color }} />
                </span>
                <span style={{ color }}>{name}</span>
              </motion.span>
            </div>
          ))}
        </div>
        <p className="font-mono text-[10px] text-muted mt-6">
          Drag a tag around, it won't leave the box.
        </p>
      </div>
    </section>
  );
}
