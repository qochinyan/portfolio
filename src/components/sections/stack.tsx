"use client";

import { motion } from "motion/react";
import { Section } from "@/components/ui/section";
import { stack } from "@/lib/data";

export function Stack() {
  return (
    <Section id="stack" number="04" label="Stack">
      <div className="py-16 md:py-24">
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl font-serif text-[40px] leading-[1.02] tracking-tight sm:text-[56px] md:text-[64px]"
        >
          What I <em>reach for.</em>
        </motion.h2>
        <p className="mt-6 max-w-xl text-muted-foreground">
          Opinionated where it matters, pragmatic everywhere else. I pick what
          fits the team and the problem.
        </p>

        <div className="mt-14 grid grid-cols-2 gap-x-10 gap-y-12 border-t border-border/70 pt-12 md:grid-cols-3 lg:grid-cols-5">
          {stack.map((group, gi) => (
            <motion.div
              key={group.group}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: gi * 0.05 }}
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
                {group.group}
              </p>
              <ul className="mt-4 space-y-2">
                {group.items.map((item) => (
                  <li key={item} className="text-[15px] text-foreground/90">
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}
