"use client";

import { motion } from "motion/react";
import { Section } from "@/components/ui/section";
import { Counter } from "@/components/ui/counter";
import { stats } from "@/lib/data";

export function About() {
  return (
    <Section id="about" number="01" label="About">
      <div className="grid grid-cols-12 gap-6 py-16 md:py-24">
        <div className="col-span-12 md:col-span-7">
          <motion.h2
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="font-serif text-[40px] leading-[1.02] tracking-tight sm:text-[56px] md:text-[64px]"
          >
            Half product engineer,
            <br />
            half <em>systems thinker.</em>
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-10 max-w-2xl space-y-6 text-base leading-relaxed text-muted-foreground sm:text-[17px]"
          >
            <p>
              I&apos;ve spent the last six years shipping web products end-to-end &mdash;
              SaaS dashboards, dev tools, design tooling. I&apos;m the engineer you put
              on the fuzzy problem: the one nobody wants to scope, that touches
              three teams, and that ships next quarter.
            </p>
            <p>
              My favourite work sits at the seam between frontend and backend.
              API contracts that age well. Latency budgets. Auth that
              doesn&apos;t leak. Design systems that survive the second year.
              I&apos;m happiest taking a brief from <em>maybe</em> to{" "}
              <em>in production</em> by myself.
            </p>
            <p>
              I write opinionated TypeScript, ship fast on Next.js + Postgres,
              and have strong feelings about test pyramids, feature flags, and
              the cost of premature abstraction.
            </p>
          </motion.div>
        </div>

        <div className="col-span-12 md:col-span-5 md:pl-8">
          <motion.dl
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="divide-y divide-border/70 border-y border-border/70"
          >
            {stats.map((s) => (
              <div
                key={s.label}
                className="flex items-baseline justify-between gap-6 py-5"
              >
                <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                  {s.label}
                </dt>
                <dd className="font-serif text-3xl tabular">
                  <Counter value={s.value} />
                </dd>
              </div>
            ))}
          </motion.dl>

          <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
            Currently
          </p>
          <p className="mt-3 text-[15px] leading-relaxed text-foreground/90">
            Open to senior fullstack roles in the EU or fully remote. Selectively
            consulting through 2026.
          </p>
        </div>
      </div>
    </Section>
  );
}
