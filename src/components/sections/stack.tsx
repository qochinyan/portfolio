"use client";

import { motion } from "motion/react";
import { Section } from "@/components/ui/section";
import { stack } from "@/lib/data";

export function Stack() {
  return (
    <Section
      id="stack"
      eyebrow="Tech stack"
      title="Tools I reach for."
      description="The day-to-day. I'm opinionated where it matters and pragmatic everywhere else — I pick what fits the team and the problem."
    >
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {stack.map((group, gi) => (
          <motion.div
            key={group.group}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.4, delay: gi * 0.05 }}
            className="rounded-2xl border border-border/70 bg-card/40 p-6 backdrop-blur"
          >
            <h3 className="text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground">
              {group.group}
            </h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-border/70 bg-background/50 px-3 py-1.5 text-sm text-foreground/90 transition hover:border-foreground/30"
                >
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
