import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

const essays: Record<
  string,
  { title: string; date: string; readingTime: string; lede: string; body: string[] }
> = {
  "running-oncall-with-two-people": {
    title: "Running on-call with two people",
    date: "2026-04-22",
    readingTime: "8 min",
    lede:
      "We were two engineers carrying a SaaS pager. For ten months. Here's what we tried, what broke us, and the runbook structure that finally made it sustainable.",
    body: [
      "The first month was fine. The second month broke us. By month three, one of us was burned out and the other was about to quit. We weren't paged that often — maybe two real incidents a week — but the dread of being paged was constant. That dread was the real cost.",
      "What we did wrong, in order: we tried to handle every alert ourselves; we documented incidents but never the runbooks; we let high-noise services keep paging us instead of fixing the root cause; and we assumed someone would automate the worst alerts \"soon\".",
      "What turned it around was a simple structural rule: every page had to leave behind one of three things — a runbook, an alert tuning, or a deletion. No exceptions. The third week we started this rule the alert volume dropped by 40%, mostly because we were finally honest about which alerts were noise.",
      "The runbook template that stuck was four headings: Symptom, First-five-minutes, Probable causes, Escalation. Nothing else. We banned ourselves from writing post-hoc analysis in runbooks — that lives in the post-mortem.",
      "If you're stuck doing two-person on-call: stop trying to optimise the rotation and start optimising what each page costs you. The rotation will sort itself out once the pager is quieter."
    ]
  }
};

export function generateStaticParams() {
  return Object.keys(essays).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const essay = essays[slug];
  if (!essay) return {};
  return { title: essay.title, description: essay.lede };
}

export default async function EssayPage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const essay = essays[slug];
  if (!essay) return notFound();

  return (
    <article className="mx-auto max-w-2xl px-6 pt-28 pb-24">
      <Link
        href="/writing"
        className="link-underline inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        All writing
      </Link>

      <p className="mt-10 flex items-baseline gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
        <span>
          {new Date(essay.date).toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric"
          })}
        </span>
        <span className="opacity-30">·</span>
        <span>{essay.readingTime}</span>
      </p>

      <h1 className="mt-5 font-serif text-[36px] leading-[1.05] tracking-tight md:text-[56px]">
        {essay.title}
      </h1>

      <p className="mt-8 text-xl leading-relaxed text-muted-foreground">{essay.lede}</p>

      <div className="mt-12 space-y-6 text-[17px] leading-[1.7] text-foreground/90">
        {essay.body.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
    </article>
  );
}
