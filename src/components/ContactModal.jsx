import { useEffect, useState } from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import Modal from "./ui/Modal.jsx";
import { SocialRow, WhatsAppIcon } from "./ui/SocialIcons.jsx";
import { EMAIL, whatsappLink } from "../lib/contact.js";

// Replace with your own endpoint from formspree.io (Form > Integration)
const FORMSPREE_ENDPOINT = "https://formspree.io/f/xgaapzvj";

export default function ContactModal({ open, onClose }) {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [need, setNeed] = useState("");
  const [status, setStatus] = useState("idle"); // idle | sending | success | error

  const canSend = name.trim() && contact.trim() && need.trim();
  const sending = status === "sending";

  // Start fresh the next time the modal opens after a successful send
  useEffect(() => {
    if (open && status === "success") setStatus("idle");
  }, [open]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!canSend || sending) return;

    setStatus("sending");

    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: name.trim(),
          email: contact.trim(), 
          message: need.trim(),
          _subject: `Project enquiry from ${name.trim()}`,
        }),
      });

      if (!res.ok) throw new Error("Request failed");

      setName("");
      setContact("");
      setNeed("");
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  return (
    <Modal open={open} onClose={onClose} labelledBy="contact-modal-title">
      <span className="font-mono text-[11px] text-muted">GET IN TOUCH</span>

      {status === "success" ? (
        <div className="py-6 text-center" role="status" aria-live="polite">
          <CheckCircle2 size={40} className="mx-auto text-[#25D366]" />
          <h3
            id="contact-modal-title"
            className="font-display text-2xl font-semibold mt-4"
          >
            Message sent.
          </h3>
          <p className="text-sm text-ink-soft mt-2 leading-relaxed">
            Thanks for reaching out. I'll get back to you at the email you
            provided.
          </p>
          <button
            type="button"
            onClick={onClose}
            className="mt-6 w-full bg-violet text-paper text-sm font-medium py-3 rounded-full hover:opacity-90 transition-opacity"
          >
            Close
          </button>
        </div>
      ) : (
        <>
          <h3
            id="contact-modal-title"
            className="font-display text-2xl font-semibold mt-2"
          >
            Let's talk about your project.
          </h3>
          <p className="text-sm text-ink-soft mt-2 leading-relaxed">
            Share a few details about what you're looking to build or improve.
            I'll review your message and get back to you by email.
          </p>

          <form onSubmit={handleSubmit} className="mt-5 space-y-3">
            <div>
              <label htmlFor="cf-name" className="sr-only">
                Your name
              </label>
              <input
                id="cf-name"
                type="text"
                required
                disabled={sending}
                placeholder="Your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full border border-line rounded-lg px-3.5 py-2.5 text-sm bg-paper focus:border-ink disabled:opacity-60"
              />
            </div>

            <div>
              <label htmlFor="cf-contact" className="sr-only">
                Your email address
              </label>
              <input
                id="cf-contact"
                type="email"
                required
                disabled={sending}
                placeholder="Your email address"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                className="w-full border border-line rounded-lg px-3.5 py-2.5 text-sm bg-paper focus:border-ink disabled:opacity-60"
              />
            </div>

            <div>
              <label htmlFor="cf-need" className="sr-only">
                What do you need?
              </label>
              <textarea
                id="cf-need"
                required
                rows={3}
                disabled={sending}
                placeholder="What do you need? A new website, a fix, an app idea..."
                value={need}
                onChange={(e) => setNeed(e.target.value)}
                className="w-full border border-line rounded-lg px-3.5 py-2.5 text-sm bg-paper focus:border-ink resize-none disabled:opacity-60"
              />
            </div>

            {status === "error" && (
              <p role="alert" className="text-sm text-red-600 leading-relaxed">
                Something went wrong and your message wasn't sent. Please try
                again, or reach me on WhatsApp or at {EMAIL}.
              </p>
            )}

            <button
              type="submit"
              disabled={!canSend || sending}
              className="w-full flex items-center justify-center gap-2 bg-violet text-paper text-sm font-medium py-3 rounded-full hover:opacity-90 transition-opacity disabled:opacity-40 disabled:cursor-not-allowed"
            >
              {sending ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  <Send size={16} />
                  Send message
                </>
              )}
            </button>
          </form>

          <div className="mt-5 flex items-center gap-3" aria-hidden="true">
            <span className="h-px flex-1 bg-line" />
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
              or
            </span>
            <span className="h-px flex-1 bg-line" />
          </div>

          <a
            href={whatsappLink()}
            target="_blank"
            rel="noreferrer"
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] py-3 text-sm font-medium text-white transition hover:brightness-95"
          >
            <WhatsAppIcon size={18} />
            Message on WhatsApp
          </a>

          <div className="mt-6 flex flex-col items-center gap-3 border-t border-line pt-5">
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
              Find me on
            </span>
            <SocialRow
              className="gap-3"
              iconClassName="flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink-soft transition-colors hover:border-ink hover:bg-ink hover:text-paper"
            />
          </div>
        </>
      )}
    </Modal>
  );
}
