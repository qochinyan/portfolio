"use client";

import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Section } from "@/components/ui/section";
import { AnimatedLink } from "@/components/ui/animated-link";
import { ProjectVisual } from "@/components/ui/project-visual";
import { Bg3DParallax } from "@/components/bg/3d/parallax-dots";
import { projects, type Project } from "@/lib/data";

export function Projects() {
  const featured = projects.find((p) => p.featured) ?? projects[0];
  const rest = projects.filter((p) => p !== featured);

  return (
    <Section id="projects" number="02" label="Selected work" className="overflow-hidden">
      <Bg3DParallax />
      <div className="py-20 md:py-28">
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl font-serif text-[44px] leading-[0.98] tracking-[-0.02em] sm:text-[64px] md:text-[80px]"
        >
          A handful of <em>real things</em> I&apos;ve shipped.
        </motion.h2>
        <p className="mt-6 max-w-xl text-muted-foreground">
          Owned end-to-end &mdash; architecture, code, deploys, and the on-call pager.
        </p>

        {/* Featured */}
        <FeaturedProject project={featured} />

        {/* Rest — table-style list */}
        <ol className="mt-12 divide-y divide-border/70 border-y border-border/70">
          {rest.map((p, i) => (
            <RowProject key={p.slug} project={p} index={i + 2} />
          ))}
        </ol>
      </div>
    </Section>
  );
}

function FeaturedProject({ project }: { project: Project }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6 }}
      className="mt-16 grid grid-cols-12 gap-6 border-t border-border/70 pt-12"
    >
      <div className="col-span-12 md:col-span-5">
        <div className="flex items-baseline gap-4">
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
            Featured · {project.year}
          </span>
        </div>
        <h3 className="mt-5 font-serif text-3xl leading-tight tracking-tight md:text-4xl">
          {project.title}
        </h3>
        <p className="mt-5 text-pretty text-muted-foreground">{project.summary}</p>

        <div className="mt-7 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
          {project.stack.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-5">
          {project.links.live && (
            <AnimatedLink
              href={project.links.live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground"
            >
              Live <ArrowUpRight className="h-3.5 w-3.5" />
            </AnimatedLink>
          )}
          {project.links.code && (
            <AnimatedLink
              href={project.links.code}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm text-muted-foreground"
            >
              Code <ArrowUpRight className="h-3.5 w-3.5" />
            </AnimatedLink>
          )}
          {project.links.case && (
            <AnimatedLink
              href={project.links.case}
              className="inline-flex items-center gap-1.5 text-sm text-muted-foreground"
            >
              Case study <ArrowUpRight className="h-3.5 w-3.5" />
            </AnimatedLink>
          )}
        </div>
      </div>

      <div className="col-span-12 md:col-span-7">
        {(project.problem || project.solution || (project.impact && project.impact.length > 0)) && (
          <dl className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            {project.problem && <Detail label="Problem">{project.problem}</Detail>}
            {project.solution && <Detail label="Solution">{project.solution}</Detail>}
            {project.impact && project.impact.length > 0 && (
              <Detail label="Impact">
                <ul className="space-y-1.5">
                  {project.impact.map((i) => (
                    <li key={i} className="text-foreground/90">
                      · {i}
                    </li>
                  ))}
                </ul>
              </Detail>
            )}
          </dl>
        )}

        <ProjectVisual
          slug={project.slug}
          label={`${project.slug} · visual`}
          className="mt-8 aspect-[16/9]"
        />

        {project.caseStudy && (
          <Link
            href={`/work/${project.slug}`}
            className="mt-6 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-foreground link-underline"
          >
            Read the case study
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        )}
      </div>
    </motion.article>
  );
}

function RowProject({ project, index }: { project: Project; index: number }) {
  const target = project.caseStudy
    ? { href: `/work/${project.slug}` as const, external: false }
    : { href: project.links.live ?? project.links.code ?? "#", external: true };
  const Wrap = target.external ? "a" : Link;
  return (
    <motion.li
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.4 }}
      className="group"
    >
      <Wrap
        href={target.href}
        target={target.external ? "_blank" : undefined}
        rel={target.external ? "noopener noreferrer" : undefined}
        className="grid grid-cols-12 items-baseline gap-4 py-7 transition-colors hover:bg-muted/40"
      >
        <span className="col-span-2 font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground tabular md:col-span-1">
          0{index}
        </span>
        <div className="col-span-10 md:col-span-5">
          <h3 className="font-serif text-xl leading-tight tracking-tight md:text-2xl">
            {project.title}
          </h3>
          <p className="mt-1.5 text-sm text-muted-foreground line-clamp-2">
            {project.summary}
          </p>
        </div>
        <div className="col-span-9 hidden flex-wrap gap-x-3 gap-y-1 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground md:col-span-5 md:flex">
          {project.stack.slice(0, 5).map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
        <div className="col-span-3 hidden items-center justify-end gap-2 md:col-span-1 md:flex">
          <span className="font-mono text-[11px] tabular text-muted-foreground">
            {project.year}
          </span>
          <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" />
        </div>
      </Wrap>
    </motion.li>
  );
}

function Detail({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
        {label}
      </dt>
      <dd className="mt-2 text-sm text-foreground/90">{children}</dd>
    </div>
  );
}
