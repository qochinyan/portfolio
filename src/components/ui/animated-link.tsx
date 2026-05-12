import type { AnchorHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

export function AnimatedLink({
  className,
  children,
  ...props
}: AnchorHTMLAttributes<HTMLAnchorElement> & { children: ReactNode }) {
  return (
    <a className={cn("link-underline transition-colors hover:text-foreground", className)} {...props}>
      {children}
    </a>
  );
}
