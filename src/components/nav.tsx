"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ThemeToggle } from "@/components/theme-toggle";
import { AnimatedLink } from "@/components/ui/animated-link";
import { Magnetic } from "@/components/ui/magnetic";
import { CommandPaletteTrigger } from "@/components/command-palette";
import { cn } from "@/lib/utils";
import { site } from "@/lib/site";

export function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-colors",
        scrolled
          ? "border-b border-border/60 bg-background/80 backdrop-blur-xl"
          : "border-b border-transparent"
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link
          href="#top"
          aria-label="Home"
          className="group flex items-baseline gap-2 text-sm tracking-tight"
        >
          <span className="font-serif text-[22px] leading-none">Aren Qochinyan</span>
          <span
            className="hidden sm:inline-block h-1.5 w-1.5 rounded-full bg-[hsl(var(--accent))]"
            aria-hidden
          />
          <span className="hidden font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground sm:inline">
            Fullstack
          </span>
        </Link>

        <nav className="hidden md:block">
          <ul className="flex items-center gap-7">
            {site.nav.map((item, i) => (
              <li key={item.href} className="flex items-baseline gap-2">
                <span className="font-mono text-[10px] text-muted-foreground tabular">
                  0{i + 1}
                </span>
                <AnimatedLink
                  href={item.href}
                  className="text-sm text-muted-foreground"
                >
                  {item.label}
                </AnimatedLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <CommandPaletteTrigger />
          <ThemeToggle />
          <Magnetic className="hidden md:inline-block">
            <a
              href={site.cv}
              download
              className="inline-flex h-9 items-center rounded-md bg-foreground px-4 text-sm font-medium text-background transition hover:bg-foreground/90"
            >
              CV
            </a>
          </Magnetic>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
            className="grid h-9 w-9 place-items-center rounded-md border border-border text-muted-foreground md:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-border/60 bg-background/95 backdrop-blur-xl md:hidden">
          <ul className="mx-auto flex max-w-6xl flex-col gap-1 px-6 py-4">
            {site.nav.map((item, i) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex items-baseline gap-3 rounded-md px-2 py-3 text-base text-foreground"
                >
                  <span className="font-mono text-[11px] text-muted-foreground tabular">
                    0{i + 1}
                  </span>
                  {item.label}
                </a>
              </li>
            ))}
            <li className="mt-2">
              <a
                href={site.cv}
                download
                onClick={() => setOpen(false)}
                className="block rounded-md bg-foreground px-4 py-3 text-center text-sm font-medium text-background"
              >
                Download CV
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
