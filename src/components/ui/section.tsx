import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Section({
  id,
  number,
  label,
  children,
  className,
  ...props
}: {
  id?: string;
  number?: string;
  label?: string;
  children?: ReactNode;
} & HTMLAttributes<HTMLElement>) {
  return (
    <section id={id} className={cn("relative scroll-mt-24", className)} {...props}>
      {(number || label) && (
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex items-baseline gap-6 border-t border-border/70 pt-10">
            {number && (
              <span className="font-mono text-[11px] tracking-[0.22em] text-muted-foreground tabular">
                {number}
              </span>
            )}
            {label && (
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
                {label}
              </span>
            )}
          </div>
        </div>
      )}
      <div className="mx-auto max-w-6xl px-6">{children}</div>
    </section>
  );
}
