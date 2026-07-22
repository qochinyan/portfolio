"use client";

import { motion } from "motion/react";
import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { Section } from "@/components/ui/section";
import { Bg3DPerspectiveGrid } from "@/components/bg/3d/perspective-grid";
import { experience } from "@/lib/data";
import { cn } from "@/lib/utils";

export function Experience() {
  return (
    <Section
      id="experience"
      number="03"
      label="Experience · placeholder pending CV"
      className="overflow-hidden"
    >
      <Bg3DPerspectiveGrid />
      <div className="py-20 md:py-28">
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl font-serif text-[44px] leading-[0.98] tracking-[-0.02em] sm:text-[64px] md:text-[80px]"
        >
          Where I&apos;ve <em>worked</em>, what I shipped.
        </motion.h2>

        <ol className="mt-14 divide-y divide-border/70 border-y border-border/70">
          {experience.map((job, i) => (
            <ExperienceRow
              key={`${job.company}-${job.start}`}
              job={job}
              defaultOpen={i === 0}
            />
          ))}
        </ol>
      </div>
    </Section>
  );
}

function ExperienceRow({
  job,
  defaultOpen = false
}: {
  job: (typeof experience)[number];
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <li>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="grid w-full grid-cols-12 items-baseline gap-4 py-7 text-left transition-colors hover:bg-muted/40"
      >
        <span className="col-span-3 font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground tabular md:col-span-2">
          {job.start} — {job.end}
        </span>
        <div className="col-span-9 md:col-span-7">
          <h3 className="font-serif text-2xl leading-tight tracking-tight md:text-3xl">
            {job.role}{" "}
            <span className="text-muted-foreground">/ {job.company}</span>
          </h3>
        </div>
        <span className="col-span-12 hidden font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground md:col-span-2 md:block">
          {job.location}
        </span>
        <span className="col-span-12 flex items-center justify-end md:col-span-1">
          <ChevronDown
            className={cn(
              "h-4 w-4 text-muted-foreground transition-transform",
              open && "rotate-180 text-foreground"
            )}
          />
        </span>
      </button>

      <motion.div
        initial={false}
        animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="overflow-hidden"
      >
        <div className="grid grid-cols-12 gap-4 pb-8 pl-0 md:pl-[16.66%]">
          <ul className="col-span-12 space-y-2 md:col-span-7">
            {job.bullets.map((b) => (
              <li key={b} className="flex gap-3 text-[15px] text-foreground/90">
                <span className="mt-2 inline-block h-[3px] w-3 shrink-0 bg-[hsl(var(--accent))]" />
                {b}
              </li>
            ))}
          </ul>
          <div className="col-span-12 md:col-span-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
              Stack
            </p>
            <p className="mt-3 text-sm text-foreground/80">
              {job.stack.join(" · ")}
            </p>
          </div>
        </div>
      </motion.div>
    </li>
  );
}
