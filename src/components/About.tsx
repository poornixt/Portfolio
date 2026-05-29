import { Reveal } from "@/components/Reveal";
import { site, stats } from "@/lib/site";

export function About() {
  return (
    <section
      id="about"
      className="scroll-mt-20 border-t border-ink/10 px-5 py-24 md:px-10 md:py-32"
    >
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-[0.9fr_1.1fr] md:gap-16">
        <Reveal>
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-gradient-to-br from-pink via-butter to-blue md:sticky md:top-24">
            <div className="absolute inset-0 flex items-end p-6">
              <span className="font-display text-7xl font-semibold text-cream/90">
                {site.name}
              </span>
            </div>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.25em] text-ink/50">
              02 — About
            </p>
            <h2 className="font-display text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
              Wardrobes with a point of view.
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mt-8 text-pretty text-lg text-ink/70">
              {site.intro}
            </p>
            <p className="mt-4 text-pretty text-lg text-ink/70">
              I work closely with photographers, directors and brands to build
              looks that feel considered, current and unmistakably theirs — from
              the first mood board to the last fitting.
            </p>
          </Reveal>

          <div className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-ink/10 bg-ink/10 sm:grid-cols-4">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={0.05 * i}>
                <div className="h-full bg-cream p-5">
                  <div className="font-display text-4xl font-semibold text-pink">
                    {s.value}
                  </div>
                  <div className="mt-1 text-sm text-ink/60">{s.label}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
