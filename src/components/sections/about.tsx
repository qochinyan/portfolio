"use client";

import { motion } from "motion/react";
import { Section } from "@/components/ui/section";
import { Counter } from "@/components/ui/counter";
import { BgFlowField } from "@/components/bg/about/flowfield";
import { stats } from "@/lib/data";

export function About() {
  return (
    <Section id="about" number="01" label="About" className="overflow-hidden">
      <BgFlowField />
      <div className="grid grid-cols-12 gap-x-6 gap-y-12 py-20 md:py-28">
        <div className="col-span-12 md:col-span-7">
          <motion.h2
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="font-serif text-[44px] leading-[0.98] tracking-[-0.02em] sm:text-[64px] md:text-[80px]"
          >
            Design engineer.
            <br />
            <em>Fullstack delivery.</em>
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-10 max-w-2xl space-y-6 text-base leading-relaxed text-muted-foreground sm:text-[17px]"
          >
            <p>
              I&apos;m a senior fullstack engineer focused on front-end, UI/UX,
              animation, and fullstack delivery. I build modern, responsive
              digital products with strong attention to user experience, clean
              UI structure, interaction design, accessibility, and overall
              product quality.
            </p>
            <p>
              I work closely with design teams, translating Figma into
              production-ready interfaces &mdash; and I&apos;ve independently
              handled UX decisions, interface logic, and feature implementation
              when there&apos;s no designer in the room. I enjoy the seam between
              design and engineering: that&apos;s where craft lives.
            </p>
            <p>
              Daily build: React, Next.js, Node.js, TypeScript, Tailwind. I also
              ship WordPress products &mdash; custom themes and plugins &mdash;
              when the brief calls for a CMS. Technical SEO, accessibility
              (WCAG, IBM Equal Access), Core Web Vitals, GA4 and modern
              AI-search readiness all sit inside my delivery pipeline by
              default.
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
            Open to senior fullstack &amp; design-engineering roles &mdash; fully
            remote (EU friendly). Selectively available for consulting through
            2026.
          </p>
        </div>
      </div>
    </Section>
  );
}
