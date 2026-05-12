"use client";

import { motion } from "motion/react";

// Placeholder. Swap in real client/employer names once you have them.
const logos = [
  "Acme SaaS",
  "Studio XYZ",
  "ContractCo",
  "Edge Labs",
  "Nightingale",
  "Helix"
] as const;

export function LogosStrip() {
  return (
    <section className="border-y border-border/70">
      <div className="mx-auto max-w-6xl px-6 py-10">
        <div className="grid grid-cols-12 items-center gap-4">
          <p className="col-span-12 font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground sm:col-span-3">
            Worked with
          </p>
          <ul className="col-span-12 flex flex-wrap items-center gap-x-10 gap-y-4 sm:col-span-9">
            {logos.map((l, i) => (
              <motion.li
                key={l}
                initial={{ opacity: 0, y: 6 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: i * 0.04 }}
                className="font-serif text-xl text-foreground/70 grayscale opacity-80 transition hover:opacity-100 hover:text-foreground sm:text-2xl"
              >
                {l}
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
