import { Reveal } from "@/components/Reveal";
import { site } from "@/lib/site";

export function Contact() {
  return (
    <section
      id="contact"
      className="scroll-mt-20 px-5 py-24 md:px-10 md:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.25em] text-ink/50">
            04 — Contact
          </p>
          <h2 className="max-w-4xl font-display text-5xl font-semibold leading-[0.95] tracking-tight md:text-8xl">
            Let&apos;s make something{" "}
            <span className="italic text-pink">unforgettable.</span>
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-12 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="max-w-md text-pretty text-lg text-ink/70">
                Editorials, campaigns, red carpets or a wardrobe refresh — tell
                me what you&apos;re dreaming up.
              </p>
              <a
                href={`mailto:${site.email}`}
                className="mt-6 inline-block font-display text-3xl underline decoration-pink decoration-2 underline-offset-8 transition-colors hover:text-pink md:text-4xl"
              >
                {site.email}
              </a>
            </div>

            <ul className="flex flex-wrap gap-3">
              {site.socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-ink/20 px-5 py-2.5 text-sm font-medium transition-colors hover:border-ink hover:bg-ink hover:text-cream"
                  >
                    {s.label} ↗
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
