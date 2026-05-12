import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { AnimatedLink } from "@/components/ui/animated-link";
import { projects } from "@/lib/data";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
    openGraph: {
      title: `${project.title} · ${site.name}`,
      description: project.summary
    }
  };
}

export default async function WorkPage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return notFound();

  const cs = project.caseStudy;

  return (
    <article className="pt-28">
      {/* hero */}
      <header className="mx-auto max-w-4xl px-6 pb-14">
        <Link
          href="/#projects"
          className="link-underline inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to work
        </Link>

        <div className="mt-8 flex items-baseline gap-4 font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
          <span>{project.year}</span>
          {project.featured && (
            <>
              <span className="opacity-30">·</span>
              <span className="text-[hsl(var(--accent))]">Featured</span>
            </>
          )}
        </div>

        <h1 className="mt-5 font-serif text-[44px] leading-[1.02] tracking-tight sm:text-[64px] md:text-[80px]">
          {project.title}
        </h1>

        <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground">
          {project.summary}
        </p>

        <div className="mt-10 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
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
              Visit live <ArrowUpRight className="h-3.5 w-3.5" />
            </AnimatedLink>
          )}
          {project.links.code && (
            <AnimatedLink
              href={project.links.code}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm text-muted-foreground"
            >
              Source <ArrowUpRight className="h-3.5 w-3.5" />
            </AnimatedLink>
          )}
        </div>
      </header>

      {/* hero visual */}
      <div className="mx-auto max-w-5xl px-6">
        <div className="relative aspect-[16/9] overflow-hidden rounded-md border border-border/70 bg-muted">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,hsl(var(--accent)/0.18),transparent_55%),radial-gradient(circle_at_75%_70%,hsl(var(--accent)/0.10),transparent_55%)]" />
          <div className="absolute inset-0 grid place-items-center font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
            project hero · screenshot placeholder
          </div>
        </div>
      </div>

      {/* meta strip */}
      {cs && (
        <div className="mx-auto mt-20 max-w-4xl px-6">
          <dl className="grid grid-cols-2 divide-x divide-border/70 border-y border-border/70 sm:grid-cols-3">
            <Meta label="Role" value={cs.role} />
            <Meta label="Team" value={cs.team} />
            <Meta label="Duration" value={cs.duration} className="col-span-2 sm:col-span-1" />
          </dl>
        </div>
      )}

      {cs && (
        <>
          {/* Context */}
          <Block label="01 / Context" title="What we were trying to do">
            <p>{cs.context}</p>
          </Block>

          {/* Decisions */}
          <Block label="02 / Decisions" title="Three calls that shaped it">
            <ul className="space-y-12">
              {cs.decisions.map((d, i) => (
                <li key={d.title}>
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground tabular">
                    Decision · {String(i + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-3 font-serif text-2xl leading-tight tracking-tight md:text-3xl">
                    {d.title}
                  </h3>
                  <p className="mt-4 max-w-2xl">{d.body}</p>
                </li>
              ))}
            </ul>
          </Block>

          {/* Architecture */}
          <Block label="03 / Architecture" title="How it's wired">
            <ul className="space-y-3 font-mono text-sm text-foreground/85">
              {cs.architecture.map((a) => (
                <li key={a} className="flex gap-3">
                  <span className="mt-2 inline-block h-px w-3 shrink-0 bg-[hsl(var(--accent))]" />
                  {a}
                </li>
              ))}
            </ul>
          </Block>

          {/* Metrics */}
          <Block label="04 / Outcome" title="The numbers that matter">
            <dl className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-4">
              {cs.metrics.map((m) => (
                <div key={m.label} className="border-t border-border/70 pt-5">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                    {m.label}
                  </dt>
                  <dd className="mt-2 font-serif text-3xl tabular md:text-4xl">{m.value}</dd>
                </div>
              ))}
            </dl>
          </Block>

          {/* Learnings */}
          <Block label="05 / Learnings" title="What I'd take into the next one">
            <ul className="space-y-4">
              {cs.learnings.map((l) => (
                <li key={l} className="flex gap-3">
                  <span className="mt-2 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-[hsl(var(--accent))]" />
                  {l}
                </li>
              ))}
            </ul>
          </Block>
        </>
      )}

      {!cs && (
        <Block label="Note" title="Case study coming">
          <p>
            Deep case study for this project is in the works. In the meantime see
            the summary on{" "}
            <AnimatedLink href="/#projects" className="text-foreground">
              the work page
            </AnimatedLink>
            .
          </p>
        </Block>
      )}

      {/* footer nav */}
      <div className="mx-auto mt-24 max-w-4xl px-6 pb-16">
        <div className="flex items-center justify-between border-t border-border/70 pt-8">
          <Link
            href="/#projects"
            className="link-underline inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All work
          </Link>
          <Link
            href="/#contact"
            className="link-underline inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground"
          >
            Get in touch <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}

function Meta({ label, value, className = "" }: { label: string; value: string; className?: string }) {
  return (
    <div className={`px-5 py-5 ${className}`}>
      <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
        {label}
      </dt>
      <dd className="mt-2 text-sm text-foreground/90">{value}</dd>
    </div>
  );
}

function Block({
  label,
  title,
  children
}: {
  label: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mx-auto mt-24 max-w-4xl px-6">
      <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
        {label}
      </p>
      <h2 className="mt-4 font-serif text-3xl leading-tight tracking-tight md:text-4xl">
        {title}
      </h2>
      <div className="mt-8 max-w-2xl text-base leading-relaxed text-foreground/90 sm:text-[17px]">
        {children}
      </div>
    </section>
  );
}
