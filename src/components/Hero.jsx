import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import HeroPhotoBackdrop from "./ui/HeroPhotoBackdrop.jsx";
import { SocialRow } from "./ui/SocialIcons.jsx";
import ContactModal from "./ContactModal.jsx";

const TRUSTED_BY = [
  "David Career Hub (DCH)",
  "Lionway Ventures",
  "KDU Faculty of Applied Science",
  "Thrust Agency",
  "The Lawrence Methods",
];

export default function Hero() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <section
      id="home"
      className="pt-28 md:pt-32 pb-20 px-4 md:px-6 max-w-[1400px] mx-auto"
    >
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="relative h-[560px] sm:h-[620px] md:h-[680px] rounded-3xl overflow-hidden"
      >
        <HeroPhotoBackdrop />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/40" />

        <div className="relative z-10 flex items-center justify-between p-5 md:p-7">
          <span className="inline-flex items-center gap-2 font-mono text-[11px] text-paper border border-paper/25 bg-white/10 backdrop-blur-sm rounded-full px-3 py-1.5">
            <span className="relative flex h-1.5 w-1.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-violet opacity-75" />
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-violet" />
            </span>
            Available for new projects
          </span>

          <SocialRow
            className="gap-2"
            iconClassName="h-8 w-8 flex items-center justify-center rounded-full border border-paper/25 bg-white/10 backdrop-blur-sm text-paper hover:bg-white/20 transition-colors"
          />
        </div>

        <div className="absolute inset-x-0 bottom-0 z-10 p-5 md:p-8">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
            <div className="max-w-4xl">
              <p className="text-paper/85 text-sm md:text-base max-w-[42ch] leading-relaxed">
                I help coaches, consultants and professional firms present their
                expertise, build trust with potential clients and generate more
                enquiries through strategic websites.
              </p>

              <h1 className="font-display font-semibold text-paper leading-[0.95] tracking-tight text-[11vw] sm:text-[8vw] md:text-[6.2vw] lg:text-[104px] mt-3 -ml-1">
                Abdulsalam Olamoyegun
              </h1>
            </div>

            <button
              onClick={() => setModalOpen(true)}
              className="gradient-cta inline-flex items-center justify-center gap-2 text-paper px-6 py-3.5 text-sm font-medium rounded-full hover:opacity-90 transition-opacity duration-300 shrink-0 self-start sm:self-end"
            >
              Let's talk
              <ArrowUpRight size={16} />
            </button>
          </div>
        </div>
      </motion.div>

      <div className="mt-10 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8">
        <span className="font-mono text-[11px] text-muted whitespace-nowrap">
          SELECTED ORGANISATIONS & COLLABORATIONS
        </span>

        <div className="flex flex-wrap gap-2.5">
          {TRUSTED_BY.map((name) => (
            <span
              key={name}
              className="font-display text-sm text-ink-soft border border-line rounded-lg px-3.5 py-2"
            >
              {name}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-10 flex justify-center">
        <Link
          to="/work"
          className="inline-flex items-center gap-2 text-sm font-medium text-ink border-b border-ink/30 pb-0.5 hover:border-ink transition-colors duration-300"
        >
          View my work
          <ArrowUpRight size={16} />
        </Link>
      </div>

      <ContactModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </section>
  );
}
