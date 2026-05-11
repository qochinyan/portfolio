"use client";

import { motion } from "motion/react";
import { Section } from "@/components/ui/section";
import { stats } from "@/lib/data";

const highlights = [
  // TODO: tune to your actual story
  "End-to-end ownership: from API design to shipped UI to on-call.",
  "Pragmatic — pick boring tech where it fits, lean modern where it pays off.",
  "Care a lot about DX, observability, and test-first on the parts that matter.",
  "Comfortable as IC and as tech-lead; mentored juniors at every step."
];

export function About() {
  return (
    <Section
      id="about"
      eyebrow="About"
      title="Engineer first, builder always."
      description="I've spent the last ~6 years shipping web products end-to-end across SaaS, dev tools, and design tooling. I care about the craft, the user, and the team — in that order."
    >
      <div className="grid gap-12 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="space-y-6 text-base leading-relaxed text-muted-foreground sm:text-lg"
          >
            <p>
              {/* TODO: replace with your actual story */}
              I started writing code as a teenager, fell in love with the web, and
              never really left. Today I work as a senior fullstack engineer —
              splitting time between product engineering, system design, and
              shaping how teams build software.
            </p>
            <p>
              My favorite problems sit at the seam between frontend and backend:
              API contracts that age well, latency budgets, auth that doesn&apos;t
              leak, design systems that survive the second year. I&apos;m happiest
              when I can take a fuzzy product brief and walk it through to
              production myself.
            </p>
          </motion.div>

          <ul className="mt-10 grid gap-3 sm:grid-cols-2">
            {highlights.map((h, i) => (
              <motion.li
                key={h}
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.4, delay: 0.05 * i }}
                className="flex items-start gap-3 rounded-2xl border border-border/70 bg-card/40 p-4 backdrop-blur"
              >
                <span className="mt-1.5 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-[hsl(var(--accent))]" />
                <span className="text-sm text-foreground/90">{h}</span>
              </motion.li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-2">
          <div className="grid grid-cols-2 gap-3">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.4, delay: 0.05 * i }}
                className="rounded-2xl border border-border/70 bg-card/40 p-5 backdrop-blur"
              >
                <div className="text-3xl font-semibold tracking-tight">{s.value}</div>
                <div className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">
                  {s.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
