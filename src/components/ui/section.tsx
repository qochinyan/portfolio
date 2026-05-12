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
    <section id={id} className={cn("relative", className)} {...props}>
      {(number || label) && (
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex items-baseline gap-6 border-t border-border/70 pt-8">
            {number && (
              <span className="font-mono text-xs tracking-widest text-muted-foreground tabular">
                {number}
              </span>
            )}
            {label && (
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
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
