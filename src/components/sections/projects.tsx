"use client";

import { motion } from "motion/react";
import { ArrowUpRight, Github } from "lucide-react";
import { Section } from "@/components/ui/section";
import { Badge } from "@/components/ui/badge";
import { projects, type Project } from "@/lib/data";
import { cn } from "@/lib/utils";

export function Projects() {
  const featured = projects.find((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <Section
      id="projects"
      eyebrow="Selected work"
      title="Things I've built and shipped."
      description="A handful of recent projects. Each one I owned end-to-end — architecture, code, deploys, and the on-call pager."
    >
      <div className="grid gap-6">
        {featured && <ProjectCard project={featured} featured />}
        <div className="grid gap-6 md:grid-cols-2">
          {rest.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      </div>
    </Section>
  );
}

function ProjectCard({ project, featured = false }: { project: Project; featured?: boolean }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5 }}
      className={cn(
        "group relative overflow-hidden rounded-3xl border border-border/70 bg-card/40 p-6 backdrop-blur transition-colors hover:border-foreground/20 sm:p-8",
        featured && "lg:p-10"
      )}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(600px circle at var(--mx, 50%) var(--my, 0%), hsl(var(--accent) / 0.08), transparent 60%)"
        }}
      />

      <div className="flex flex-wrap items-center gap-3">
        {featured && (
          <Badge className="border-[hsl(var(--accent))]/30 bg-[hsl(var(--accent))]/10 text-[hsl(var(--accent))]">
            Featured
          </Badge>
        )}
        <Badge>{project.year}</Badge>
      </div>

      <h3 className="mt-4 text-balance text-xl font-semibold tracking-tight sm:text-2xl">
        {project.title}
      </h3>
      <p className="mt-3 max-w-3xl text-pretty text-muted-foreground">{project.summary}</p>

      <div className={cn("mt-6 grid gap-6", featured && "lg:grid-cols-3")}>
        <DetailBlock label="Problem" body={project.problem} />
        <DetailBlock label="Solution" body={project.solution} />
        <div>
          <Label>Impact</Label>
          <ul className="mt-2 space-y-1.5 text-sm text-foreground/90">
            {project.impact.map((i) => (
              <li key={i} className="flex gap-2">
                <span className="mt-1.5 inline-block h-1 w-1 shrink-0 rounded-full bg-[hsl(var(--accent))]" />
                {i}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-7 flex flex-wrap items-center gap-2">
        {project.stack.map((t) => (
          <Badge key={t}>{t}</Badge>
        ))}
      </div>

      <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-border/70 pt-5">
        {project.links.live && (
          <a
            href={project.links.live}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground transition hover:text-[hsl(var(--accent))]"
          >
            Live
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        )}
        {project.links.code && (
          <a
            href={project.links.code}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition hover:text-foreground"
          >
            <Github className="h-3.5 w-3.5" />
            Code
          </a>
        )}
        {project.links.case && (
          <a
            href={project.links.case}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition hover:text-foreground"
          >
            Case study
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        )}
      </div>
    </motion.article>
  );
}

function DetailBlock({ label, body }: { label: string; body: string }) {
  return (
    <div>
      <Label>{label}</Label>
      <p className="mt-2 text-sm text-foreground/90">{body}</p>
    </div>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return (
    <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
      {children}
    </span>
  );
}
