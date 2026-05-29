import { Reveal } from "@/components/Reveal";
import { services } from "@/lib/site";

export function Services() {
  return (
    <section
      id="services"
      className="scroll-mt-20 bg-ink px-5 py-24 text-cream md:px-10 md:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.25em] text-cream/50">
            03 — Services
          </p>
          <h2 className="max-w-3xl font-display text-4xl font-semibold tracking-tight md:text-6xl">
            What I bring to set.
          </h2>
        </Reveal>

        <div className="mt-14 border-t border-cream/15">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={0.04 * i}>
              <div className="group flex flex-col gap-3 border-b border-cream/15 py-7 transition-colors hover:bg-cream/5 md:flex-row md:items-center md:gap-10 md:px-4">
                <span className="font-mono text-sm text-pink">
                  0{i + 1}
                </span>
                <h3 className="font-display text-3xl font-medium transition-transform duration-300 group-hover:translate-x-2 md:w-1/3 md:text-4xl">
                  {s.title}
                </h3>
                <p className="text-pretty text-cream/60 md:flex-1">{s.desc}</p>
                <span className="hidden text-2xl text-cream/30 transition-all duration-300 group-hover:translate-x-1 group-hover:text-pink md:block">
                  →
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
