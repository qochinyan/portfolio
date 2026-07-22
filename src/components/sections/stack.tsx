"use client";

import { motion } from "motion/react";
import { Section } from "@/components/ui/section";
import { Bg3DParticleCloud } from "@/components/bg/3d/particle-cloud";
import { stack } from "@/lib/data";

export function Stack() {
  return (
    <Section id="stack" number="04" label="Stack" className="overflow-hidden">
      <Bg3DParticleCloud />
      <div className="py-20 md:py-28">
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl font-serif text-[44px] leading-[0.98] tracking-[-0.02em] sm:text-[64px] md:text-[80px]"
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
