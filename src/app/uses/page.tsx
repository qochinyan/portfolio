import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Uses",
  description: "The hardware, software, and services I use every day."
};

const groups = [
  {
    label: "Editor & Terminal",
    items: [
      ["Editor", "Cursor (Claude + GPT)"],
      ["Terminal", "Ghostty"],
      ["Shell", "zsh + starship"],
      ["Multiplexer", "tmux"],
      ["Diff tool", "delta"]
    ]
  },
  {
    label: "Daily build",
    items: [
      ["Language", "TypeScript everywhere"],
      ["Framework", "Next.js (App Router)"],
      ["Database", "Postgres / ClickHouse"],
      ["ORM", "Drizzle, sometimes Prisma"],
      ["Hosting", "Vercel + Cloudflare"],
      ["CI", "GitHub Actions"]
    ]
  },
  {
    label: "Hardware",
    items: [
      ["Laptop", "MacBook Pro 16\" M3 Max · 64GB"],
      ["Display", "Studio Display"],
      ["Keyboard", "Keychron Q1 Pro · Holy Pandas"],
      ["Mouse", "MX Master 3S"],
      ["Headphones", "Sony WH-1000XM5"],
      ["Mic", "Shure SM7B (rarely)"]
    ]
  },
  {
    label: "Services",
    items: [
      ["Email", "Fastmail"],
      ["Calendar", "Cron"],
      ["Notes", "Obsidian"],
      ["Tasks", "Linear (work) · Things (life)"],
      ["Reading", "Reader (Readwise) + Kindle"],
      ["Music", "Spotify · Apple Classical"]
    ]
  }
] as const;

export default function UsesPage() {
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
        / uses
      </p>

      <h1 className="mt-4 font-serif text-[48px] leading-[1.02] tracking-tight md:text-[72px]">
        What I <em>use.</em>
      </h1>

      <p className="mt-8 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
        Tools, hardware, services. I rotate slowly &mdash; I&apos;d rather know
        five things deeply than touch fifty.
      </p>

      <div className="mt-16 space-y-14">
        {groups.map((group) => (
          <section key={group.label}>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
              {group.label}
            </p>
            <dl className="mt-4 divide-y divide-border/70 border-y border-border/70">
              {group.items.map(([key, value]) => (
                <div key={key} className="flex items-baseline justify-between gap-6 py-3.5">
                  <dt className="text-sm text-muted-foreground">{key}</dt>
                  <dd className="text-right text-[15px] text-foreground/90">{value}</dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
      </div>

      <p className="mt-16 max-w-2xl text-sm text-muted-foreground">
        Last reviewed May 2026. Inspired by{" "}
        <a
          href="https://uses.tech"
          target="_blank"
          rel="noopener noreferrer"
          className="link-underline text-foreground"
        >
          uses.tech
        </a>
        .
      </p>
    </article>
  );
}
