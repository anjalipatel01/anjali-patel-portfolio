"use client";

import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

const technologies = ["React", "TypeScript", "Next.js", "GraphQL", "AWS AppSync"];

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="top" className="relative isolate overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_75%_28%,rgba(22,163,74,0.12),transparent_32%),radial-gradient(circle_at_15%_80%,rgba(34,211,238,0.05),transparent_28%)]" />
      <div className="pointer-events-none absolute inset-0 -z-10 opacity-40 [background-image:linear-gradient(rgba(167,176,172,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(167,176,172,0.06)_1px,transparent_1px)] [background-size:4rem_4rem] [mask-image:linear-gradient(to_bottom,black,transparent_78%)]" />

      <div className="mx-auto grid min-h-[720px] max-w-7xl items-center gap-16 px-6 pb-20 pt-36 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:px-10 lg:pb-28 lg:pt-44">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <p className="mb-6 font-mono text-xs font-medium tracking-[0.18em] text-[var(--accent-bright)]">
            FRONTEND SOFTWARE DEVELOPER
          </p>
          <h1 className="font-display max-w-2xl text-5xl font-semibold leading-[0.98] tracking-[-0.03em] text-[var(--foreground)] sm:text-6xl lg:text-8xl">
            Building thoughtful digital experiences.
          </h1>
          <p className="mt-8 max-w-xl text-base leading-8 text-[var(--muted)] sm:text-lg">
            10 years of experience building enterprise web applications with React,
            JavaScript, TypeScript and modern web technologies.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a
              href="#experience"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-[var(--accent)] px-5 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-bright)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--cyan)]"
            >
              View Experience
              <ArrowUpRight aria-hidden="true" size={17} />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.1, ease: "easeOut" }}
          className="relative w-full lg:justify-self-end"
        >
          <div className="relative w-full max-w-[27rem] overflow-hidden rounded-xl border border-[var(--border-strong)] bg-[rgba(17,23,22,0.82)] p-6 shadow-2xl shadow-black/20 sm:p-8">
            <div className="absolute right-0 top-0 h-32 w-32 bg-[radial-gradient(circle_at_top_right,rgba(34,211,238,0.14),transparent_68%)]" />
            <div className="relative">
              <div className="flex items-center justify-between border-b border-[var(--border)] pb-5">
                <span className="font-mono text-[0.68rem] tracking-[0.16em] text-[var(--muted)]">
                  FRONTEND ENGINEERING
                </span>
                <span className="size-2 rounded-full bg-[var(--accent-bright)] shadow-[0_0_14px_rgba(34,197,94,0.8)]" />
              </div>

              <div className="grid grid-cols-2 gap-3 py-7">
                {technologies.slice(0, 4).map((technology) => (
                  <div
                    key={technology}
                    className="rounded-md border border-[var(--border)] bg-[rgba(23,32,29,0.72)] px-3 py-3 text-sm text-[var(--foreground)]"
                  >
                    {technology}
                  </div>
                ))}
              </div>

              <div className="border-t border-[var(--border)] pt-5">
                <p className="font-display text-3xl font-semibold text-[var(--foreground)]">10 years</p>
                <p className="mt-1 text-sm text-[var(--muted)]">Enterprise applications</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-8 gap-y-3 border-t border-[var(--border)] px-6 py-6 lg:px-10">
        <span className="font-mono text-[0.65rem] tracking-[0.16em] text-[var(--muted)]">WORKING WITH</span>
        {technologies.map((technology) => (
          <span key={technology} className="text-sm text-[var(--muted)]">
            {technology}
          </span>
        ))}
      </div>
    </section>
  );
}