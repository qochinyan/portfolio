"use client";

import { motion } from "motion/react";
import { ArrowDown, Download } from "lucide-react";
import { AnimatedLink } from "@/components/ui/animated-link";
import { Magnetic } from "@/components/ui/magnetic";
import { site } from "@/lib/site";

const ease = [0.22, 1, 0.36, 1] as const;

const headlineWords: { text: string; italic?: boolean; serif?: boolean }[] = [
  { text: "Senior", italic: true, serif: true },
  { text: "fullstack" },
  { text: "engineer" },
  { text: "building", italic: true, serif: true },
  { text: "things" },
  { text: "on", italic: true, serif: true },
  { text: "the" },
  { text: "web.", italic: true, serif: true }
];

export function Hero() {
  return (
    <section className="relative isolate flex min-h-[100svh] flex-col justify-center overflow-hidden pt-28 pb-20">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 mx-auto max-w-6xl border-x border-border/40"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-1/2 -z-10 hidden w-px -translate-x-1/2 bg-border/40 md:block"
      />

      <div className="mx-auto w-full max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease }}
          className="grid grid-cols-12 items-baseline gap-2 text-muted-foreground"
        >
          <span className="col-span-2 font-mono text-[10px] uppercase tracking-[0.22em] tabular md:col-span-1">
            00 /
          </span>
          <span className="col-span-10 font-mono text-[11px] uppercase tracking-[0.18em] md:col-span-11">
            Index <span className="mx-2 opacity-40">·</span>{" "}
            <span className="text-foreground">{site.location}</span>
            <span className="mx-2 opacity-40">·</span>
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-[hsl(var(--accent))] blink" />
              Available · 2026
            </span>
          </span>
        </motion.div>

        <h1 className="mt-10 max-w-[18ch] text-balance text-[44px] leading-[0.95] tracking-[-0.02em] sm:text-[72px] md:text-[96px] lg:text-[112px]">
          {headlineWords.map((w, i) => (
            <motion.span
              key={`${w.text}-${i}`}
              initial={{ opacity: 0, y: 14, filter: "blur(4px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.6, ease, delay: 0.1 + i * 0.06 }}
              className={`inline-block ${w.serif ? "font-serif" : "font-sans font-medium"} ${
                w.italic ? "italic" : ""
              } ${w.serif ? "" : "tracking-tight"}`}
            >
              {w.text}
              {i < headlineWords.length - 1 ? " " : ""}
            </motion.span>
          ))}
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease, delay: 0.85 }}
          className="mt-12 grid grid-cols-12 gap-6 md:gap-10"
        >
          <p className="col-span-12 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg md:col-span-7">
            I&apos;m Aren — I design and ship full products end-to-end. TypeScript,
            React/Next.js, Node, Postgres. Six years of taking fuzzy briefs into
            production code that real users depend on.
          </p>

          <div className="col-span-12 flex flex-wrap items-center gap-5 md:col-span-5 md:justify-end">
            <Magnetic>
              <a
                href="#projects"
                className="group inline-flex h-12 items-center gap-2.5 rounded-md bg-foreground px-6 text-[15px] font-medium text-background transition hover:bg-foreground/90"
              >
                Selected work
                <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
              </a>
            </Magnetic>
            <Magnetic strength={6}>
              <a
                href={site.cv}
                download
                className="inline-flex h-12 items-center gap-2 rounded-md border border-border px-5 text-[15px] font-medium text-foreground transition hover:bg-muted"
              >
                <Download className="h-4 w-4" />
                CV
              </a>
            </Magnetic>
            <AnimatedLink href={site.social.email} className="text-sm text-muted-foreground">
              {site.email}
            </AnimatedLink>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.1 }}
        className="mx-auto mt-24 w-full max-w-6xl px-6"
      >
        <div className="flex items-center justify-between border-t border-border/70 pt-5 text-[11px] text-muted-foreground">
          <span className="font-mono uppercase tracking-[0.22em]">Scroll</span>
          <div className="flex items-center gap-6 font-mono tabular uppercase tracking-[0.18em]">
            <span className="hidden sm:inline">Latest · FinTrack SaaS</span>
            <span>↓</span>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
