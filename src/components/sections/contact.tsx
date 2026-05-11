"use client";

import { motion } from "motion/react";
import { ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import { Section } from "@/components/ui/section";
import { site } from "@/lib/site";

export function Contact() {
  return (
    <Section id="contact">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5 }}
        className="relative overflow-hidden rounded-3xl border border-border/70 bg-card/40 p-10 text-center backdrop-blur sm:p-16"
      >
        <div aria-hidden className="absolute inset-0 -z-10 bg-radial-fade opacity-70" />
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-[hsl(var(--accent))]">
          Get in touch
        </p>
        <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight sm:text-5xl">
          Have a role, a project, or an idea?
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-pretty text-muted-foreground sm:text-lg">
          I&apos;m currently open to senior fullstack roles and selective consulting. The
          fastest way to reach me is email — I usually respond within a day.
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <a
            href={site.social.email}
            className="group inline-flex h-12 items-center gap-2 rounded-full bg-foreground px-6 text-sm font-medium text-background transition hover:bg-foreground/90"
          >
            <Mail className="h-4 w-4" />
            {site.email}
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
          <a
            href={site.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center gap-2 rounded-full border border-border/80 bg-background/40 px-5 text-sm font-medium text-foreground backdrop-blur transition hover:border-foreground/30"
          >
            <Linkedin className="h-4 w-4" />
            LinkedIn
          </a>
          <a
            href={site.social.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center gap-2 rounded-full border border-border/80 bg-background/40 px-5 text-sm font-medium text-foreground backdrop-blur transition hover:border-foreground/30"
          >
            <Github className="h-4 w-4" />
            GitHub
          </a>
        </div>
      </motion.div>
    </Section>
  );
}
