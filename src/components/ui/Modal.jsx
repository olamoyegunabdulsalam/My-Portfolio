import { useEffect } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";

export default function Modal({ open, onClose, children, labelledBy }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  // Portal to <body> so no ancestor (the nav's pointer-events-none wrapper,
  // page transitions) can block clicks or trap the overlay's stacking.
  return createPortal(
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-4 "
      role="dialog"
      aria-modal="true"
      aria-labelledby={labelledBy}
    >
      {/* Backdrop */}
      <button
        aria-label="Close"
        onClick={onClose}
        className="absolute inset-0 bg-ink/50 backdrop-blur-sm animate-[fadeIn_0.2s_ease-out]"
      />

      {/* Panel */}
      <div className="relative w-full max-w-sm max-h-[calc(100dvh-2rem)] overflow-y-auto overscroll-contain bg-paper-raised border border-line rounded-2xl p-6 animate-[fadeIn_0.25s_ease-out]">
        <button
          onClick={onClose}
          aria-label="Close dialog"
          className="absolute top-4 right-4 h-8 w-8 flex items-center justify-center rounded-full hover:bg-paper"
        >
          <X size={16} />
        </button>
        {children}
      </div>
    </div>,
    document.body,
  );
}