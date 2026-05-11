"use client";

import { motion } from "motion/react";
import { Quote } from "lucide-react";
import { Section } from "@/components/ui/section";
import { testimonials } from "@/lib/data";

export function Testimonials() {
  return (
    <Section
      eyebrow="Kind words"
      title="What people I've worked with say."
      description="A few quotes from managers, peers, and clients."
    >
      <div className="grid gap-4 md:grid-cols-3">
        {testimonials.map((t, i) => (
          <motion.figure
            key={t.name}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.4, delay: i * 0.05 }}
            className="flex flex-col rounded-2xl border border-border/70 bg-card/40 p-6 backdrop-blur"
          >
            <Quote className="h-5 w-5 text-[hsl(var(--accent))]" />
            <blockquote className="mt-4 text-pretty text-foreground/90">
              &ldquo;{t.quote}&rdquo;
            </blockquote>
            <figcaption className="mt-6 border-t border-border/70 pt-4 text-sm">
              <div className="font-medium text-foreground">{t.name}</div>
              <div className="text-muted-foreground">{t.title}</div>
            </figcaption>
          </motion.figure>
        ))}
      </div>
    </Section>
  );
}
