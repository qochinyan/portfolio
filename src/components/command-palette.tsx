"use client";

import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Briefcase,
  Calendar,
  Code2,
  Command,
  Layers,
  Mail,
  Moon,
  Search,
  Sun,
  Wrench
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/brand-icons";
import { useTheme } from "next-themes";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { site } from "@/lib/site";
import { projects } from "@/lib/data";

type Item = {
  id: string;
  label: string;
  group: string;
  icon: ReactNode;
  hint?: string;
  href?: string;
  external?: boolean;
  action?: () => void;
};

const EVT = "cmdk:open";
export function openCmdK() {
  window.dispatchEvent(new Event(EVT));
}

export function CommandPaletteTrigger({ className }: { className?: string }) {
  return (
    <button
      type="button"
      aria-label="Open command menu"
      onClick={() => openCmdK()}
      className={cn(
        "hidden h-9 items-center gap-2 rounded-md border border-border bg-muted/40 px-3 text-xs text-muted-foreground transition hover:border-foreground/30 hover:text-foreground md:inline-flex",
        className
      )}
    >
      <Search className="h-3.5 w-3.5" />
      <span className="font-mono">Search</span>
      <span className="ml-3 inline-flex items-center gap-0.5 rounded border border-border bg-background/60 px-1.5 py-0.5 font-mono text-[10px]">
        <Command className="h-2.5 w-2.5" />K
      </span>
    </button>
  );
}

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const { setTheme, resolvedTheme } = useTheme();

  useEffect(() => {
    const toggle = () => setOpen((v) => !v);
    const onOpen = () => setOpen(true);
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        toggle();
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener(EVT, onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(EVT, onOpen);
    };
  }, []);

  useEffect(() => {
    if (open) {
      setActive(0);
      setQ("");
      setTimeout(() => inputRef.current?.focus(), 10);
    }
  }, [open]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const items: Item[] = useMemo(() => {
    const isDark = resolvedTheme === "dark";
    return [
      { id: "nav-work", label: "Selected work", group: "Pages", icon: <Briefcase className="h-4 w-4" />, href: "/#projects" },
      { id: "nav-about", label: "About", group: "Pages", icon: <Search className="h-4 w-4" />, href: "/#about" },
      { id: "nav-experience", label: "Experience", group: "Pages", icon: <Calendar className="h-4 w-4" />, href: "/#experience" },
      { id: "nav-stack", label: "Stack", group: "Pages", icon: <Layers className="h-4 w-4" />, href: "/#stack" },
      { id: "nav-contact", label: "Contact", group: "Pages", icon: <Mail className="h-4 w-4" />, href: "/#contact" },
      { id: "page-now", label: "/ now — what I'm working on", group: "More", icon: <Calendar className="h-4 w-4" />, href: "/now" },
      { id: "page-writing", label: "/ writing — essays & notes", group: "More", icon: <BookOpen className="h-4 w-4" />, href: "/writing" },
      { id: "page-uses", label: "/ uses — tools & hardware", group: "More", icon: <Wrench className="h-4 w-4" />, href: "/uses" },
      ...projects.map((p) => ({
        id: `proj-${p.slug}`,
        label: p.title,
        group: "Projects",
        icon: <Code2 className="h-4 w-4" />,
        hint: p.year,
        href: `/work/${p.slug}`
      })),
      { id: "cv", label: "Download CV", group: "Actions", icon: <ArrowRight className="h-4 w-4" />, href: site.cv, external: true },
      {
        id: "theme",
        label: `Switch to ${isDark ? "light" : "dark"} theme`,
        group: "Actions",
        icon: isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />,
        action: () => setTheme(isDark ? "light" : "dark")
      },
      { id: "soc-gh", label: "GitHub", group: "Elsewhere", icon: <GitHubIcon className="h-4 w-4" />, href: site.social.github, external: true },
      { id: "soc-li", label: "LinkedIn", group: "Elsewhere", icon: <LinkedInIcon className="h-4 w-4" />, href: site.social.linkedin, external: true },
      { id: "soc-mail", label: site.email, group: "Elsewhere", icon: <Mail className="h-4 w-4" />, href: site.social.email, external: true }
    ];
  }, [resolvedTheme, setTheme]);

  const filtered = useMemo(() => {
    if (!q.trim()) return items;
    const needle = q.toLowerCase();
    return items.filter(
      (it) => it.label.toLowerCase().includes(needle) || it.group.toLowerCase().includes(needle)
    );
  }, [items, q]);

  const grouped = useMemo(() => {
    const map = new Map<string, Item[]>();
    for (const it of filtered) {
      const arr = map.get(it.group) ?? [];
      arr.push(it);
      map.set(it.group, arr);
    }
    return Array.from(map.entries());
  }, [filtered]);

  const flat = filtered;

  const select = (i: number) => {
    const it = flat[i];
    if (!it) return;
    if (it.action) it.action();
    if (it.href) {
      if (it.external) {
        window.open(it.href, "_blank", "noopener,noreferrer");
      } else {
        router.push(it.href);
      }
    }
    setOpen(false);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          className="fixed inset-0 z-[70] bg-background/60 backdrop-blur-md"
          onClick={() => setOpen(false)}
        >
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-modal
            className="mx-auto mt-24 max-w-xl overflow-hidden rounded-lg border border-border bg-card shadow-[0_30px_60px_-20px_rgba(0,0,0,0.4)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-border px-4">
              <Search className="h-4 w-4 text-muted-foreground" />
              <input
                ref={inputRef}
                value={q}
                onChange={(e) => {
                  setQ(e.target.value);
                  setActive(0);
                }}
                onKeyDown={(e) => {
                  if (e.key === "ArrowDown") {
                    e.preventDefault();
                    setActive((a) => Math.min(a + 1, flat.length - 1));
                  } else if (e.key === "ArrowUp") {
                    e.preventDefault();
                    setActive((a) => Math.max(a - 1, 0));
                  } else if (e.key === "Enter") {
                    e.preventDefault();
                    select(active);
                  }
                }}
                placeholder="Type to search — pages, projects, actions…"
                className="h-12 flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
              />
              <kbd className="rounded border border-border bg-muted px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
                ESC
              </kbd>
            </div>

            <div className="max-h-[60vh] overflow-y-auto p-1.5">
              {flat.length === 0 ? (
                <p className="px-4 py-8 text-center text-sm text-muted-foreground">No results.</p>
              ) : (
                grouped.map(([group, list]) => (
                  <div key={group} className="mb-1.5">
                    <p className="px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                      {group}
                    </p>
                    <ul>
                      {list.map((it) => {
                        const i = flat.indexOf(it);
                        return (
                          <li key={it.id}>
                            <button
                              type="button"
                              onMouseEnter={() => setActive(i)}
                              onClick={() => select(i)}
                              className={cn(
                                "flex w-full items-center gap-3 rounded-md px-3 py-2 text-left text-sm transition-colors",
                                active === i ? "bg-muted text-foreground" : "text-foreground/85"
                              )}
                            >
                              <span className="text-muted-foreground">{it.icon}</span>
                              <span className="flex-1 truncate">{it.label}</span>
                              {it.hint && (
                                <span className="font-mono text-[11px] text-muted-foreground">{it.hint}</span>
                              )}
                              {it.external ? <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground" /> : null}
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                ))
              )}
            </div>

            <div className="flex items-center gap-4 border-t border-border bg-muted/40 px-4 py-2 font-mono text-[10px] text-muted-foreground">
              <span className="flex items-center gap-1">
                <kbd className="rounded border border-border bg-background px-1 py-0.5">↑↓</kbd>
                navigate
              </span>
              <span className="flex items-center gap-1">
                <kbd className="rounded border border-border bg-background px-1 py-0.5">↵</kbd>
                select
              </span>
              <span className="ml-auto">
                Press <kbd className="rounded border border-border bg-background px-1 py-0.5">⌘K</kbd> to open
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
