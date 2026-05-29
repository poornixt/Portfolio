"use client";

import { motion } from "motion/react";
import { projects } from "@/lib/site";

const ease = [0.16, 1, 0.3, 1] as const;

export function Work() {
  return (
    <section id="work" className="scroll-mt-20 px-5 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.25em] text-ink/50">
              01 — Portfolio
            </p>
            <h2 className="font-display text-5xl font-semibold tracking-tight md:text-7xl">
              Selected work
            </h2>
          </div>
          <p className="max-w-sm text-pretty text-ink/60">
            A snapshot of recent editorial, campaign and celebrity projects.
            Replace these with your favourite shoots.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2">
          {projects.map((p, i) => (
            <motion.article
              key={p.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, ease, delay: (i % 2) * 0.1 }}
              className={`group ${i % 2 === 1 ? "sm:mt-16" : ""}`}
            >
              <a href="#contact" className="block">
                <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
                  <div
                    className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-105"
                    style={{
                      backgroundImage: `linear-gradient(135deg, ${p.from}, ${p.to})`,
                    }}
                  />
                  <div className="absolute inset-0 bg-ink/0 transition-colors duration-500 group-hover:bg-ink/20" />
                  <span className="absolute left-4 top-4 rounded-full bg-cream/90 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-ink">
                    {p.category}
                  </span>
                  <div className="absolute inset-x-4 bottom-4 flex translate-y-3 flex-wrap gap-2 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                    {p.tags.map((t) => (
                      <span
                        key={t}
                        className="rounded-full bg-cream/90 px-3 py-1 text-xs font-medium text-ink"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-5 flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-2xl font-medium md:text-3xl">
                    {p.title}
                  </h3>
                  <span className="font-mono text-sm text-ink/50">{p.year}</span>
                </div>
                <p className="mt-1 text-sm text-ink/60">{p.client}</p>
              </a>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
