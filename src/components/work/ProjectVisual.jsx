import { useRef } from "react";
import FloatingBalls from "./FloatingBalls.jsx";

// Screenshot + a scatter of draggable "balls" naming what the product does.
// TODO: drop real screenshots in /public/screenshots/ and pass their path
// as `screenshot` from Work.jsx — until then this shows a placeholder.
export default function ProjectVisual({ screenshot, alt, features = [] }) {
  const containerRef = useRef(null);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full min-h-[280px] rounded-xl overflow-hidden border border-line bg-paper"
    >
      {screenshot ? (
        <img
          src={screenshot}
          alt={alt}
          className="absolute inset-0 h-full w-full object-cover"
        />
      ) : (
        <div
          className="absolute inset-0 flex items-center justify-center"
          style={{
            backgroundImage:
              "repeating-linear-gradient(45deg, var(--color-line) 0, var(--color-line) 1px, transparent 1px, transparent 12px)",
          }}
        >
          <span className="font-mono text-[11px] text-muted border border-line-strong bg-paper-raised rounded-full px-3 py-1.5">
            Screenshot goes here
          </span>
        </div>
      )}

      <div className="absolute inset-0 bg-gradient-to-b from-black/15 via-transparent to-transparent pointer-events-none" />

      <FloatingBalls labels={features} containerRef={containerRef} />
    </div>
  );
}
