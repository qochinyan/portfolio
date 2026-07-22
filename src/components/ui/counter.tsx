"use client";

import { useInView, useMotionValue, useSpring } from "motion/react";
import { useEffect, useRef, useState } from "react";

type Props = {
  value: string;
  className?: string;
};

// Parses "1.2k", "61%", "180ms", "3 days → 2 hrs", etc. into a numeric target
// when sensible; otherwise falls back to fading the value in as text.
export function Counter({ value, className }: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const [display, setDisplay] = useState(value);

  // Try to extract a leading number
  const match = value.match(/^(\d+(?:\.\d+)?)(.*)$/);
  const numeric = match ? Number(match[1]) : null;
  const suffix = match ? match[2] : "";

  const mv = useMotionValue(0);
  const spring = useSpring(mv, { stiffness: 60, damping: 16, mass: 0.8 });

  useEffect(() => {
    if (numeric == null) return;
    if (inView) mv.set(numeric);
  }, [inView, numeric, mv]);

  useEffect(() => {
    if (numeric == null) {
      setDisplay(inView ? value : value);
      return;
    }
    return spring.on("change", (v) => {
      const isInt = Number.isInteger(numeric);
      const formatted = isInt ? Math.round(v).toString() : v.toFixed(1);
      setDisplay(`${formatted}${suffix}`);
    });
  }, [spring, numeric, suffix, value, inView]);

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
}
