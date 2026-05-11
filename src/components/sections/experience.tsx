"use client";

import { motion } from "motion/react";
import { Section } from "@/components/ui/section";
import { Badge } from "@/components/ui/badge";
import { experience } from "@/lib/data";

export function Experience() {
  return (
    <Section
      id="experience"
      eyebrow="Experience"
      title="Where I've worked, what I shipped."
      description="A short timeline. Roles, scope, and the outcomes I'm proudest of."
    >
      <ol className="relative space-y-10 border-l border-border/70 pl-8 sm:pl-12">
        {experience.map((job, i) => (
          <motion.li
            key={`${job.company}-${job.start}`}
            initial={{ opacity: 0, x: -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.4, delay: i * 0.05 }}
            className="relative"
          >
            <span className="absolute -left-[37px] top-2 grid h-3 w-3 place-items-center rounded-full border border-border bg-background sm:-left-[49px]">
              <span className="h-1.5 w-1.5 rounded-full bg-[hsl(var(--accent))]" />
            </span>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-lg font-semibold tracking-tight">
                {job.role}{" "}
                <span className="text-muted-foreground font-normal">· {job.company}</span>
              </h3>
              <span className="text-sm text-muted-foreground">
                {job.start} — {job.end} · {job.location}
              </span>
            </div>
            <ul className="mt-4 space-y-1.5 text-sm text-foreground/90">
              {job.bullets.map((b) => (
                <li key={b} className="flex gap-2">
                  <span className="mt-1.5 inline-block h-1 w-1 shrink-0 rounded-full bg-[hsl(var(--accent))]" />
                  {b}
                </li>
              ))}
            </ul>
            <div className="mt-4 flex flex-wrap gap-2">
              {job.stack.map((t) => (
                <Badge key={t}>{t}</Badge>
              ))}
            </div>
          </motion.li>
        ))}
      </ol>
    </Section>
  );
}
