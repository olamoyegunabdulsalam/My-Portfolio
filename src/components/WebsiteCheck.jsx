import { useState } from "react";
import { Send, Check, AlertCircle } from "lucide-react";
import { LineReveal } from "./ui/Reveal.jsx";
import Magnetic from "./ui/Magnetic.jsx";

const EMAIL = "olamoyegunabdulsalam59@gmail.com";
const FORMSPREE_ENDPOINT = "https://formspree.io/f/myeebpkl";
const CHECKS = ["Performance", "SEO", "Accessibility", "Best practices"];

const inputClass =
  "w-full border border-line rounded-xl px-4 py-3 text-base bg-paper focus:border-ink";
const labelClass =
  "block font-mono text-[10px] uppercase tracking-[0.16em] text-muted mb-2";

export default function WebsiteCheck() {
  const [url, setUrl] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle"); 

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === "sending") return;
    const form = e.currentTarget;

    if (form.elements._gotcha?.value) return;

    setStatus("sending");
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          _subject: "Free website review request",
          website: url.trim(),
          email: email.trim(), 
        }),
      });
      setStatus(res.ok ? "success" : "error");
    } catch {
      setStatus("error");
    }
  };

  const reset = () => {
    setStatus("idle");
    setUrl("");
    setEmail("");
  };

  return (
    <section
      id="check"
      className="px-4 md:px-6 py-16 md:py-24 max-w-[1400px] mx-auto"
    >
      <div className="relative overflow-hidden rounded-[2.5rem] border border-line-strong px-6 py-14 md:px-14 md:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 -bottom-40 h-96 w-96 rounded-full opacity-60"
          style={{
            background:
              "radial-gradient(circle, rgba(109,40,217,0.14), transparent 65%)",
          }}
        />
        <div className="relative grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
              Free Website Review
            </span>
            <LineReveal
              lines={[
                "Is your website",
                "actually working",
                ["for you?", "text-muted"],
              ]}
              className="mt-4 font-display text-5xl font-semibold leading-[0.95] tracking-[-0.055em] md:text-7xl lg:text-8xl"
            />
            <p className="mt-8 max-w-lg text-[15px] leading-7 text-ink-soft md:text-base">
              I'll review your website to uncover issues that could be affecting
              how visitors experience your business online. You'll receive a
              clear breakdown of what needs attention, from performance and
              search visibility to accessibility and usability, along with
              practical recommendations for improvement.
            </p>
            <ul className="mt-6 flex flex-wrap gap-2" aria-label="What I check">
              {CHECKS.map((c) => (
                <li
                  key={c}
                  className="font-mono text-[10px] uppercase tracking-[0.12em] px-3 py-1.5 rounded-full border border-line-strong text-muted"
                >
                  {c}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 lg:self-end">
            <div className="rounded-3xl border border-line bg-paper-raised/70 p-6 md:p-8">
              {status === "success" ? (
                <div role="status" aria-live="polite">
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-violet text-paper">
                    <Check size={20} aria-hidden="true" />
                  </div>
                  <p className="font-display text-2xl font-semibold tracking-[-0.03em] text-ink">
                    Request received.
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                    Thanks. I'll review{" "}
                    <span className="font-medium text-ink break-all">
                      {url.trim()}
                    </span>{" "}
                    and send you a breakdown at{" "}
                    <span className="font-medium text-ink break-all">
                      {email.trim()}
                    </span>
                    .
                  </p>
                  <button
                    onClick={reset}
                    className="mt-4 text-xs font-mono text-violet underline underline-offset-2"
                  >
                    Check another site
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <label htmlFor="site-url" className={labelClass}>
                    Your website address
                  </label>
                  <input
                    id="site-url"
                    name="website"
                    type="text"
                    inputMode="url"
                    autoComplete="url"
                    required
                    placeholder="yourbusiness.com"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    className={inputClass}
                  />

                  <label htmlFor="site-email" className={`${labelClass} mt-4`}>
                    Your email address
                  </label>
                  <input
                    id="site-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    placeholder="you@yourbusiness.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={inputClass}
                  />

                  {/* Honeypot: hidden from people and screen readers, catches simple bots */}
                  <input
                    type="text"
                    name="_gotcha"
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    className="hidden"
                  />

                  {status === "error" && (
                    <p
                      role="alert"
                      className="mt-4 flex items-start gap-2 rounded-xl border border-line-strong bg-paper px-4 py-3 text-sm leading-relaxed text-ink"
                    >
                      <AlertCircle
                        size={16}
                        className="mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>
                        Sorry, that didn't go through. Please try again, or
                        email me at{" "}
                        <a
                          href={`mailto:${EMAIL}`}
                          className="font-medium underline underline-offset-2"
                        >
                          {EMAIL}
                        </a>
                        .
                      </span>
                    </p>
                  )}

                  <div className="mt-5">
                    <Magnetic className="w-full">
                      <button
                        type="submit"
                        disabled={status === "sending"}
                        className="w-full flex items-center justify-center gap-2 gradient-cta text-paper text-sm font-medium py-3.5 rounded-full hover:opacity-90 transition-opacity disabled:opacity-60 disabled:cursor-wait"
                      >
                        <Send size={14} aria-hidden="true" />
                        {status === "sending"
                          ? "Sending…"
                          : "Get a free website check"}
                      </button>
                    </Magnetic>
                  </div>
                </form>
              )}
              <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-muted pt-3">
                Want to run an initial automated check yourself? Try{" "}
                <a
                  href="https://auditiq-psi.vercel.app/"
                  target="_blank"
                  rel="noreferrer"
                  className="font-medium text-ink underline underline-offset-2"
                >
                  AuditIQ.
                </a>{" "}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
