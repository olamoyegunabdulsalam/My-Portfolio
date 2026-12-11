import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

function LiveLink({ href, title, name, label = "View live website" }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${label}: ${name || title} (opens in a new tab)`}
      className="group/btn mt-6 mr-3 inline-flex items-center gap-2 rounded-full border border-ink/25 px-5 py-2.5 text-sm font-medium text-ink transition-colors duration-300 hover:bg-ink hover:text-paper focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
    >
      {label}
      <ArrowUpRight
        size={16}
        strokeWidth={1.7}
        aria-hidden="true"
        className="transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
      />
    </a>
  );
}

function Screenshot({ src, alt, href }) {
  const img = (
    <div className="aspect-video overflow-hidden rounded-lg border border-line bg-paper-raised">
      <img
        src={src}
        alt={alt}
        width={1280}
        height={720}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover/img:scale-[1.03]"
      />
    </div>
  );
  // The image link is a convenience only. The labelled text link is the real
  // action, so keep this one out of the tab order and the accessibility tree.
  return href ? (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      tabIndex={-1}
      aria-hidden="true"
      className="group/img block"
    >
      {img}
    </a>
  ) : (
    <div className="group/img">{img}</div>
  );
}

export default function EditorialRows({ items }) {
  return (
    <div className="border-t border-line">
      {items.map((item, i) => {
        // `image` can be one path, or `images` an array of { src, alt, href }
        const images = item.images
          ? item.images
          : item.image
            ? [{ src: item.image, href: item.href }]
            : [];
        const links = item.links ?? (item.href ? [{ href: item.href }] : []);
        const flip = i % 2 === 1;

        return (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{
              duration: 0.6,
              delay: i * 0.05,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="group border-b border-line py-8 md:py-10"
          >
            <div className="grid gap-8 md:grid-cols-12 md:items-center md:gap-10">
              <div
                className={`flex items-baseline gap-4 md:gap-8 ${
                  images.length ? "md:col-span-7" : "md:col-span-12"
                } ${flip ? "md:order-2" : ""}`}
              >
                <span className="font-mono text-xs tracking-[0.1em] text-muted shrink-0">
                  {item.number}
                </span>
                <div>
                  {item.meta && (
                    <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-muted mb-2">
                      {item.meta}
                    </span>
                  )}
                  <h3 className="text-2xl md:text-3xl font-semibold tracking-[-0.03em] text-ink">
                    {item.title}
                  </h3>
                  {item.detail && (
                    <p className="mt-3 max-w-xl text-[15px] leading-7 text-muted">
                      {item.detail}
                    </p>
                  )}
                  {item.built && (
                    <ul
                      className="mt-4 flex flex-wrap gap-2"
                      aria-label={`What I built for ${item.title}`}
                    >
                      {item.built.map((b) => (
                        <li
                          key={b}
                          className="rounded-full border border-line px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-ink-soft"
                        >
                          {b}
                        </li>
                      ))}
                    </ul>
                  )}
                  {item.note && (
                    <p className="mt-5 max-w-xl border-l-2 border-violet pl-4 font-display text-lg leading-snug tracking-[-0.02em] text-ink md:text-xl">
                      {item.note}
                    </p>
                  )}

                  {links.length > 0 ? (
                    <div className="flex flex-wrap">
                      {links.map((l) => (
                        <LiveLink
                          key={l.href}
                          href={l.href}
                          title={item.title}
                          name={l.name}
                          label={l.label}
                        />
                      ))}
                    </div>
                  ) : item.hrefLabel ? (
                    <span className="mt-6 block font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                      {item.hrefLabel}
                    </span>
                  ) : null}
                </div>
              </div>

              {images.length > 0 && (
                <div
                  className={`space-y-3 md:col-span-5 ${flip ? "md:order-1" : ""}`}
                >
                  {images.map((img) => (
                    <Screenshot
                      key={img.src}
                      src={img.src}
                      alt={
                        img.alt ||
                        `Screenshot of the ${item.title} website homepage`
                      }
                      href={img.href}
                    />
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
