"use client";

import { motion } from "motion/react";
import { ArrowDown, Download } from "lucide-react";
import { AnimatedLink } from "@/components/ui/animated-link";
import { Magnetic } from "@/components/ui/magnetic";
import { Typewriter } from "@/components/ui/typewriter";
import { BgMarkets } from "@/components/bg/markets";
import { site } from "@/lib/site";
import { projects } from "@/lib/data";

const ease = [0.22, 1, 0.36, 1] as const;

const headline: { text: string; serif?: boolean; italic?: boolean }[] = [
  { text: "Modern", italic: true, serif: true },
  { text: "web" },
  { text: "products" },
  { text: "—", italic: true, serif: true },
  { text: "from", italic: true, serif: true },
  { text: "Figma" },
  { text: "to", italic: true, serif: true },
  { text: "production." }
];

export function Hero() {
  const featured = projects.filter((p) => p.featured).map((p) => p.title);
  const tickerWords = featured.length > 0 ? featured : projects.slice(0, 4).map((p) => p.title);

  return (
    <section className="relative isolate flex min-h-[100svh] flex-col justify-center overflow-hidden pt-32 pb-24 sm:pt-36">
      <BgMarkets />

      <div className="mx-auto w-full max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease }}
          className="grid grid-cols-12 items-baseline gap-2 text-muted-foreground"
        >
          <span className="col-span-2 font-mono text-[10px] uppercase tracking-[0.22em] tabular md:col-span-1">
            00 /
          </span>
          <span className="col-span-10 font-mono text-[10px] uppercase tracking-[0.22em] sm:text-[11px] md:col-span-11">
            Index <span className="mx-2 opacity-40">·</span>{" "}
            <span className="text-foreground">{site.location}</span>
            <span className="mx-2 opacity-40">·</span>
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-[hsl(var(--accent))] blink" />
              Open · senior · remote
            </span>
          </span>
        </motion.div>

        <h1 className="mt-16 max-w-[16ch] text-balance text-[44px] leading-[0.92] tracking-[-0.025em] sm:mt-20 sm:text-[80px] md:text-[104px] lg:text-[120px]">
          {headline.map((w, i) => (
            <motion.span
              key={`${w.text}-${i}`}
              initial={{ opacity: 0, y: 18, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.7, ease, delay: 0.12 + i * 0.07 }}
              className={`inline-block pr-[0.18em] last:pr-0 ${
                w.serif ? "font-serif" : "font-sans font-medium"
              } ${w.italic ? "italic text-foreground/85" : ""}`}
            >
              {w.text}
            </motion.span>
          ))}
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease, delay: 0.95 }}
          className="mt-12 inline-flex max-w-full flex-wrap items-center gap-x-3 gap-y-1 rounded-2xl border border-border/70 bg-card/40 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground backdrop-blur sm:rounded-full sm:text-[12px]"
        >
          <span className="inline-flex shrink-0 items-center gap-3">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-[hsl(var(--accent))] blink" />
            <span>Currently shipping</span>
          </span>
          <span className="hidden opacity-30 sm:inline">/</span>
          <Typewriter
            words={tickerWords}
            className="min-w-[12ch] text-foreground"
            typeSpeed={55}
            deleteSpeed={28}
            holdMs={1800}
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease, delay: 1.05 }}
          className="mt-12 grid grid-cols-12 gap-x-6 gap-y-10 md:gap-x-10"
        >
          <p className="col-span-12 max-w-xl text-pretty text-[17px] leading-relaxed text-muted-foreground sm:text-lg md:col-span-7">
            I&apos;m <span className="text-foreground">Aren</span> — senior fullstack
            engineer focused on front-end, UI/UX, animation, and fullstack delivery.
            Clean UI, performance, accessibility, and SEO are the floor, not the
            ceiling.
          </p>

          <div className="col-span-12 flex flex-wrap items-center gap-4 md:col-span-5 md:justify-end">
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
            <AnimatedLink
              href={site.social.email}
              className="text-sm text-muted-foreground"
            >
              {site.email}
            </AnimatedLink>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.3 }}
        className="mx-auto mt-28 w-full max-w-6xl px-6"
      >
        <div className="flex items-center justify-between border-t border-border/70 pt-5 font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
          <span>Scroll</span>
          <span className="hidden tabular sm:inline">11 shipped · 6+ years · 95+ Lighthouse</span>
          <span>↓</span>
        </div>
      </motion.div>
    </section>
  );
}
