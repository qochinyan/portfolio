import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import { AnimatedLink } from "@/components/ui/animated-link";

export const metadata: Metadata = {
  title: "Now",
  description: "What I'm working on, learning, and reading right now."
};

const lastUpdated = "May 2026"; // TODO update monthly

export default function NowPage() {
  return (
    <article className="mx-auto max-w-3xl px-6 pt-28 pb-24">
      <Link
        href="/"
        className="link-underline inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Home
      </Link>

      <div className="mt-10 flex items-baseline justify-between font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
        <span>/ now</span>
        <span>Last updated · {lastUpdated}</span>
      </div>

      <h1 className="mt-4 font-serif text-[48px] leading-[1.02] tracking-tight md:text-[72px]">
        What I&apos;m doing
        <br />
        <em>right now.</em>
      </h1>

      <p className="mt-8 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
        Inspired by{" "}
        <AnimatedLink href="https://nownownow.com/about" target="_blank" rel="noopener noreferrer">
          Derek Sivers&apos; /now movement
        </AnimatedLink>
        . An honest snapshot — what I&apos;m focused on, what I&apos;m learning, and
        what I&apos;m saying no to.
      </p>

      <Section label="Focus">
        <p>
          {/* TODO replace */}
          Wrapping up a 9-month modernisation of a multi-tenant SaaS billing
          stack. Splitting time between writing TypeScript and writing post-mortems.
        </p>
        <p>
          Open to my next senior fullstack role — ideally a small, product-led
          team where I can own a domain end-to-end. EU or fully remote.
        </p>
      </Section>

      <Section label="Reading">
        <ul className="space-y-3">
          <li>
            <em>Designing Data-Intensive Applications</em> &mdash; Martin Kleppmann (re-reading the streaming chapters)
          </li>
          <li>
            <em>A Philosophy of Software Design</em> &mdash; John Ousterhout
          </li>
          <li>
            <AnimatedLink href="https://shape.up" target="_blank" rel="noopener noreferrer">
              Shape Up
            </AnimatedLink>{" "}
            &mdash; for the third time, still useful
          </li>
        </ul>
      </Section>

      <Section label="Building">
        <ul className="space-y-3">
          <li>A small CLI for tracking deploy timings across our monorepo (will OSS).</li>
          <li>This portfolio. The site itself is part of the work sample.</li>
          <li>Notes on running on-call with two people — turning into an essay.</li>
        </ul>
      </Section>

      <Section label="Learning">
        <ul className="space-y-3">
          <li>The new <span className="font-mono text-sm">PARTITION BY</span> patterns in Postgres 17.</li>
          <li>Effect-TS for typed error handling — undecided if it&apos;ll stick.</li>
          <li>How to give better PR feedback. Harder than it looks.</li>
        </ul>
      </Section>

      <Section label="Saying no to">
        <ul className="space-y-3">
          <li>Side-projects that aren&apos;t shipped within a weekend.</li>
          <li>Twitter (mostly).</li>
          <li>Frameworks-of-the-week.</li>
        </ul>
      </Section>
    </article>
  );
}

function Section({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <section className="mt-16 border-t border-border/70 pt-8">
      <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
        {label}
      </p>
      <div className="mt-5 space-y-4 text-base leading-relaxed text-foreground/90 sm:text-[17px]">
        {children}
      </div>
    </section>
  );
}
