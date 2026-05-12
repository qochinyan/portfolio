import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Writing",
  description: "Essays and notes on building software."
};

const posts = [
  {
    slug: "running-oncall-with-two-people",
    title: "Running on-call with two people",
    date: "2026-04-22",
    readingTime: "8 min",
    excerpt:
      "What we tried, what broke us, and the runbook structure that finally made it sustainable for a tiny team.",
    available: true
  },
  {
    slug: "rls-in-anger",
    title: "Row-level security in anger",
    date: "2026-02-10",
    readingTime: "11 min",
    excerpt:
      "Six months of running multi-tenant Postgres with RLS. The good, the bad, and the queries that surprised us.",
    available: false
  },
  {
    slug: "the-modular-monolith-comeback",
    title: "We pulled our microservices back into a monolith",
    date: "2025-11-04",
    readingTime: "6 min",
    excerpt:
      "Why we split the system, what it cost us, and what we kept after we put it back together.",
    available: false
  }
] as const;

export default function WritingPage() {
  return (
    <article className="mx-auto max-w-3xl px-6 pt-28 pb-24">
      <Link
        href="/"
        className="link-underline inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Home
      </Link>

      <p className="mt-10 font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
        / writing
      </p>

      <h1 className="mt-4 font-serif text-[48px] leading-[1.02] tracking-tight md:text-[72px]">
        Notes from the <em>build.</em>
      </h1>

      <p className="mt-8 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
        Essays on shipping software in small teams &mdash; what worked, what
        broke us, and what I&apos;d do differently.
      </p>

      <ol className="mt-16 divide-y divide-border/70 border-y border-border/70">
        {posts.map((p, i) => (
          <li key={p.slug}>
            {p.available ? (
              <Link
                href={`/writing/${p.slug}`}
                className="group grid grid-cols-12 items-baseline gap-4 py-7 transition-colors hover:bg-muted/40"
              >
                <Row index={i + 1} post={p} clickable />
              </Link>
            ) : (
              <div
                className="grid grid-cols-12 items-baseline gap-4 py-7 opacity-60"
                aria-disabled
              >
                <Row index={i + 1} post={p} />
              </div>
            )}
          </li>
        ))}
      </ol>

      <p className="mt-12 font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
        More coming. RSS soon.
      </p>
    </article>
  );
}

function Row({
  index,
  post,
  clickable = false
}: {
  index: number;
  post: (typeof posts)[number];
  clickable?: boolean;
}) {
  return (
    <>
      <span className="col-span-2 font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground tabular md:col-span-1">
        0{index}
      </span>
      <div className="col-span-10 md:col-span-8">
        <h2 className="font-serif text-xl leading-tight tracking-tight md:text-2xl">
          {post.title}
        </h2>
        <p className="mt-1.5 text-sm text-muted-foreground line-clamp-2">{post.excerpt}</p>
      </div>
      <span className="col-span-7 hidden font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground md:col-span-2 md:block">
        {new Date(post.date).toLocaleDateString("en-US", {
          year: "numeric",
          month: "short",
          day: "2-digit"
        })}
      </span>
      <span className="col-span-5 flex items-center justify-end gap-2 font-mono text-[11px] text-muted-foreground md:col-span-1">
        {post.available ? (
          <>
            {post.readingTime}
            {clickable && <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />}
          </>
        ) : (
          <span className="rounded border border-border bg-muted/40 px-1.5 py-0.5 text-[10px] uppercase tracking-[0.18em]">
            Soon
          </span>
        )}
      </span>
    </>
  );
}
