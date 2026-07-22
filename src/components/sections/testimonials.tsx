"use client";

import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";
import { Section } from "@/components/ui/section";
import { testimonials } from "@/lib/data";

export function Testimonials() {
  const [i, setI] = useState(0);
  const t = testimonials[i];

  useEffect(() => {
    const id = setInterval(() => setI((v) => (v + 1) % testimonials.length), 7000);
    return () => clearInterval(id);
  }, []);

  return (
    <Section number="05" label="Notes from people I've worked with">
      <div className="py-20 md:py-28">
        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-12 md:col-span-2">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
              {String(i + 1).padStart(2, "0")} / {String(testimonials.length).padStart(2, "0")}
            </p>
          </div>

          <div className="col-span-12 md:col-span-9">
            <AnimatePresence mode="wait">
              <motion.figure
                key={t.name}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <blockquote className="font-serif text-3xl leading-[1.2] tracking-tight text-foreground sm:text-4xl md:text-[44px]">
                  <span className="text-[hsl(var(--accent))]">&ldquo;</span>
                  {t.quote}
                  <span className="text-[hsl(var(--accent))]">&rdquo;</span>
                </blockquote>
                <figcaption className="mt-8 flex items-baseline gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                  <span className="text-foreground">{t.name}</span>
                  <span className="opacity-40">·</span>
                  <span>{t.title}</span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>

          <div className="col-span-12 mt-6 flex items-center gap-3 md:col-span-1 md:mt-0 md:flex-col md:justify-end">
            <button
              type="button"
              aria-label="Previous"
              onClick={() => setI((v) => (v - 1 + testimonials.length) % testimonials.length)}
              className="grid h-9 w-9 place-items-center rounded-md border border-border text-muted-foreground transition hover:text-foreground"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label="Next"
              onClick={() => setI((v) => (v + 1) % testimonials.length)}
              className="grid h-9 w-9 place-items-center rounded-md border border-border text-muted-foreground transition hover:text-foreground"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </Section>
  );
}
