"use client";

import { motion } from "motion/react";
import { ArrowDown, ArrowUpRight, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { site } from "@/lib/site";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden pt-32 pb-24 sm:pt-44 sm:pb-32">
      <div className="absolute inset-0 -z-10 bg-radial-fade" />
      <div className="absolute inset-0 -z-10 bg-grid opacity-40" />

      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          </span>
          <Badge className="border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300">
            Open to senior roles · {site.location}
          </Badge>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.05 }}
          className="mt-6 max-w-4xl text-balance text-5xl font-semibold tracking-tight sm:text-6xl md:text-7xl"
        >
          {site.role.split(" ").slice(0, -1).join(" ")}{" "}
          <span className="bg-gradient-to-br from-foreground via-foreground to-[hsl(var(--accent))] bg-clip-text text-transparent">
            {site.role.split(" ").slice(-1)}
          </span>{" "}
          shipping product end-to-end.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="mt-6 max-w-2xl text-pretty text-lg text-muted-foreground"
        >
          I&apos;m {site.name.split(" ")[0]} — a fullstack engineer focused on TypeScript,
          React/Next.js, and Node. I help teams ship fast, accessible, well-tested products
          that scale to real users.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="mt-10 flex flex-wrap items-center gap-3"
        >
          <a href="#projects">
            <Button size="lg">
              View selected work
              <ArrowDown className="h-4 w-4" />
            </Button>
          </a>
          <a href={site.cv} download>
            <Button size="lg" variant="secondary">
              <Download className="h-4 w-4" />
              Download CV
            </Button>
          </a>
          <a href={site.social.email}>
            <Button size="lg" variant="ghost">
              Get in touch
              <ArrowUpRight className="h-4 w-4" />
            </Button>
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-16 flex flex-wrap items-center gap-x-8 gap-y-3 text-xs uppercase tracking-[0.18em] text-muted-foreground"
        >
          <span>Trusted stack</span>
          {[
            "TypeScript",
            "Next.js",
            "Node.js",
            "PostgreSQL",
            "AWS",
            "Tailwind"
          ].map((s) => (
            <span key={s} className="text-foreground/70">
              {s}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
