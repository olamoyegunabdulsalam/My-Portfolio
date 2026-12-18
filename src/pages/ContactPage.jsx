import { Link } from "react-router-dom";
import { ArrowUpRight, CheckCircle2, Loader2, Mail, Send } from "lucide-react";
import { LineReveal, Reveal } from "../components/ui/Reveal.jsx";
import { WhatsAppIcon } from "../components/ui/SocialIcons.jsx";
import { EMAIL, whatsappLink } from "../lib/contact.js";
import { useEnquiryForm } from "../hooks/useEnquiryForm.js";
import { usePageMeta } from "../hooks/usePageMeta.js";
import { PAGE_META } from "../content/site.js";

const LABEL =
  "mb-2 block font-mono text-[11px] uppercase tracking-[0.12em] text-muted";
const FIELD =
  "w-full rounded-xl border border-line bg-paper px-4 py-3.5 text-[15px] text-ink placeholder:text-muted transition-colors focus:border-ink disabled:opacity-60";

export default function ContactPage() {
  usePageMeta(PAGE_META["/contact"].name, PAGE_META["/contact"].description, {
    path: "/contact",
  });

  const {
    name,
    setName,
    contact,
    setContact,
    need,
    setNeed,
    status,
    canSend,
    sending,
    resetStatus,
    handleSubmit,
  } = useEnquiryForm();

  return (
    <div className="pt-16 md:pt-20">
      <section className="mx-auto max-w-[1400px] px-4 pb-8 pt-12 md:px-6 md:pb-12 md:pt-20">
        {/* Headline */}
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
          Contact
        </span>
        <LineReveal
          as="h1"
          lines={[
            "Your website should make",
            ["choosing your services easier.", "text-muted"],
          ]}
          className="mt-4 max-w-5xl text-balance font-display text-[2.6rem] font-semibold leading-[0.95] tracking-[-0.055em] sm:text-6xl lg:text-7xl"
        />

        <div className="mt-12 grid gap-12 md:mt-16 lg:grid-cols-12 lg:gap-14">
          {/* Context */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <Reveal delay={0.1}>
                <p className="max-w-md text-[15px] leading-7 text-ink-soft md:text-base">
                  When potential clients visit your website, they should
                  understand what you offer, see why they can trust you and
                  know exactly how to take the next step.
                </p>
                <p className="mt-6 max-w-md border-l-2 border-violet pl-4 font-display text-xl font-medium leading-snug tracking-[-0.03em] md:text-2xl">
                  Let's build an online presence that does that for your
                  business.
                </p>
              </Reveal>

              <Reveal delay={0.2} className="mt-8">
                <ul
                  className="flex flex-wrap gap-2"
                  aria-label="Services"
                >
                  {["WordPress websites", "Custom-coded websites"].map((s) => (
                    <li
                      key={s}
                      className="rounded-full border border-line px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-muted"
                    >
                      {s}
                    </li>
                  ))}
                </ul>
                <span className="mt-6 inline-flex items-center gap-2 font-mono text-[11px] text-ink-soft">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-violet opacity-60" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-violet" />
                  </span>
                  Available for new projects
                </span>
              </Reveal>
            </div>
          </div>

          {/* Form */}
          <Reveal delay={0.15} y={16} className="lg:col-span-7">
            <div className="rounded-3xl border border-line bg-paper-raised p-6 md:p-10">
              {status === "success" ? (
                <div
                  className="py-6 text-center md:py-10"
                  role="status"
                  aria-live="polite"
                >
                  <CheckCircle2 size={44} className="mx-auto text-accent" />
                  <h2 className="mt-5 font-display text-3xl font-semibold tracking-[-0.045em] md:text-4xl">
                    Enquiry sent.
                  </h2>
                  <p className="mx-auto mt-3 max-w-sm text-[15px] leading-7 text-ink-soft">
                    Thanks for reaching out. I'll review your project details
                    and get back to you at the email you provided.
                  </p>
                  <div className="mt-8 flex flex-wrap items-center justify-center gap-5">
                    <button
                      type="button"
                      onClick={resetStatus}
                      className="gradient-cta rounded-full px-6 py-3 text-sm font-medium text-paper transition-opacity hover:opacity-90"
                    >
                      Send another enquiry
                    </button>
                    <Link
                      to="/work"
                      className="group inline-flex items-center gap-1.5 border-b border-ink/30 pb-0.5 text-sm font-medium text-ink transition-colors hover:border-ink"
                    >
                      See my work
                      <ArrowUpRight
                        size={15}
                        className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </Link>
                  </div>
                </div>
              ) : (
                <>
                  <h2
                    id="enquiry-title"
                    className="font-display text-3xl font-semibold tracking-[-0.045em] md:text-4xl"
                  >
                    Tell me about your project.
                  </h2>
                  <p className="mt-2 text-[15px] leading-7 text-ink-soft">
                    Share what you need, and let's explore how I can help.
                  </p>

                  <form
                    onSubmit={handleSubmit}
                    aria-labelledby="enquiry-title"
                    className="mt-8 space-y-5"
                  >
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="enquiry-name" className={LABEL}>
                          Your name
                        </label>
                        <input
                          id="enquiry-name"
                          type="text"
                          required
                          autoComplete="name"
                          disabled={sending}
                          placeholder="Full name"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className={FIELD}
                        />
                      </div>
                      <div>
                        <label htmlFor="enquiry-email" className={LABEL}>
                          Email address
                        </label>
                        <input
                          id="enquiry-email"
                          type="email"
                          required
                          autoComplete="email"
                          disabled={sending}
                          placeholder="you@business.com"
                          value={contact}
                          onChange={(e) => setContact(e.target.value)}
                          className={FIELD}
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="enquiry-project" className={LABEL}>
                        Your project
                      </label>
                      <textarea
                        id="enquiry-project"
                        required
                        rows={6}
                        disabled={sending}
                        placeholder="Tell me about your business, what you'd like your website to do and any timeline you have in mind."
                        value={need}
                        onChange={(e) => setNeed(e.target.value)}
                        className={`${FIELD} resize-none`}
                      />
                    </div>

                    {status === "error" && (
                      <p
                        role="alert"
                        className="text-sm leading-relaxed text-red-600"
                      >
                        Something went wrong and your message wasn't sent.
                        Please try again, or reach me on WhatsApp or at {EMAIL}.
                      </p>
                    )}

                    <div>
                      <button
                        type="submit"
                        disabled={!canSend || sending}
                        className="gradient-cta flex w-full items-center justify-center gap-2 rounded-full px-7 py-4 text-[13px] font-medium tracking-[0.08em] text-paper transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        {sending ? (
                          <>
                            <Loader2 size={16} className="animate-spin" />
                            SENDING...
                          </>
                        ) : (
                          <>
                            <Send size={16} />
                            SEND MY PROJECT ENQUIRY
                          </>
                        )}
                      </button>
                      <p className="mt-3 text-center font-mono text-[11px] text-muted">
                        I'll review your message and reply by email.
                      </p>
                    </div>
                  </form>

                  <div
                    className="mt-8 flex items-center gap-3"
                    aria-hidden="true"
                  >
                    <span className="h-px flex-1 bg-line" />
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                      or reach me directly
                    </span>
                    <span className="h-px flex-1 bg-line" />
                  </div>

                  <div className="mt-6 grid gap-3 sm:grid-cols-2">
                    <a
                      href={whatsappLink()}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-center gap-2 rounded-full bg-[#25D366] py-3 text-sm font-medium text-white transition hover:brightness-95"
                    >
                      <WhatsAppIcon size={18} />
                      Message on WhatsApp
                    </a>
                    <a
                      href={`mailto:${EMAIL}`}
                      className="flex items-center justify-center gap-2 rounded-full border border-line-strong py-3 text-sm font-medium text-ink transition-colors hover:border-ink"
                    >
                      <Mail size={16} />
                      Send an email
                    </a>
                  </div>
                </>
              )}
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
