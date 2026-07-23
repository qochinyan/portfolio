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
            Fullstack engineer.
            <br />
            <em>Scalable Systems.</em>
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-10 max-w-2xl space-y-6 text-base leading-relaxed text-muted-foreground sm:text-[17px]"
          >
            <p>
              I&apos;m a Senior Full Stack Engineer specializing in scalable web applications, SaaS platforms, and AI-powered
              products. I design and build production-ready software across frontend, backend, databases, cloud
              infrastructure, and system architecture.
            </p>
            <p>
              I enjoy solving complex engineering challenges—from designing APIs and optimizing database queries to
              improving application performance, scalability, security, and developer experience. I take ownership of
              the entire development lifecycle, from architecture and implementation to deployment and monitoring.
            </p>
            <p>
              My daily stack includes React, Next.js, Node.js, NestJS, TypeScript, PostgreSQL, Docker, Cloudflare, and
              modern AI tooling. Performance, maintainability, accessibility (WCAG, IBM Equal Access), SEO, Core Web
              Vitals, and clean architecture are built into every project from the start.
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
              <div key={s.label} className="flex items-baseline justify-between gap-6 py-5">
                <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">{s.label}</dt>
                <dd className="font-serif text-3xl tabular">
                  <Counter value={s.value} />
                </dd>
              </div>
            ))}
          </motion.dl>

          <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">Currently</p>
          <p className="mt-3 text-[15px] leading-relaxed text-foreground/90">
            Open to Senior Full Stack, AI & Software Engineering roles.
            <br />
            Available for consulting and long-term projects.
          </p>
        </div>
      </div>
    </Section>
  );
}
