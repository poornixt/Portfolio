"use client";

import { motion } from "motion/react";
import { site } from "@/lib/site";

const ease = [0.16, 1, 0.3, 1] as const;

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
};

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-dvh flex-col justify-center overflow-hidden px-5 pb-16 pt-28 md:px-10"
    >
      {/* floating accent blocks */}
      <motion.div
        aria-hidden
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease, delay: 0.2 }}
        className="pointer-events-none absolute -right-16 top-24 hidden h-72 w-72 rounded-full bg-pink/30 blur-3xl md:block"
      />
      <motion.div
        aria-hidden
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease, delay: 0.4 }}
        className="pointer-events-none absolute -left-20 bottom-10 hidden h-80 w-80 rounded-full bg-blue/20 blur-3xl md:block"
      />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative mx-auto w-full max-w-7xl"
      >
        <motion.p
          variants={item}
          className="mb-6 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.25em] text-ink/60"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-ink px-3 py-1 text-cream">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-pink" />
            {site.available ? "Available for Spring '26" : "Booking now"}
          </span>
          <span className="hidden sm:inline">
            {site.role} — {site.location}
          </span>
        </motion.p>

        <h1 className="font-display text-[clamp(3rem,11vw,11rem)] font-semibold leading-[0.9] tracking-tight">
          <motion.span variants={item} className="block">
            I turn clothes
          </motion.span>
          <motion.span variants={item} className="block">
            into{" "}
            <span className="italic text-pink">character.</span>
          </motion.span>
        </h1>

        <motion.p
          variants={item}
          className="mt-8 max-w-xl text-pretty text-lg text-ink/70 md:text-xl"
        >
          {site.tagline}
        </motion.p>

        <motion.div
          variants={item}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <a
            href="#work"
            className="group inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3.5 text-base font-medium text-cream transition-transform hover:-translate-y-0.5"
          >
            View selected work
            <span className="transition-transform group-hover:translate-x-1">
              →
            </span>
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full border border-ink/20 px-7 py-3.5 text-base font-medium transition-colors hover:border-ink hover:bg-ink hover:text-cream"
          >
            Get in touch
          </a>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.8 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 font-mono text-[10px] uppercase tracking-[0.3em] text-ink/40 md:block"
      >
        Scroll to explore ↓
      </motion.div>
    </section>
  );
}
