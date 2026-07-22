"use client";

import {
  motion,
  useMotionValue,
  useSpring,
  type MotionValue
} from "motion/react";
import { createContext, useContext, useEffect, type ReactNode } from "react";

type Ctx = {
  x: MotionValue<number>; // -1 .. 1
  y: MotionValue<number>;
};

const MouseCtx = createContext<Ctx | null>(null);

export function MouseProvider({ children }: { children: ReactNode }) {
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  // Spring so transforms feel weighted rather than twitchy.
  const x = useSpring(rawX, { stiffness: 90, damping: 20, mass: 0.7 });
  const y = useSpring(rawY, { stiffness: 90, damping: 20, mass: 0.7 });

  useEffect(() => {
    let raf = 0;
    let lastE: { x: number; y: number } | null = null;

    const onMove = (e: MouseEvent) => {
      lastE = { x: e.clientX, y: e.clientY };
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        if (!lastE) return;
        rawX.set((lastE.x / window.innerWidth - 0.5) * 2);
        rawY.set((lastE.y / window.innerHeight - 0.5) * 2);
      });
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [rawX, rawY]);

  return <MouseCtx.Provider value={{ x, y }}>{children}</MouseCtx.Provider>;
}

export function useMouse() {
  const ctx = useContext(MouseCtx);
  // Always-on fallback so SSR / outside-provider use doesn't crash.
  const fbX = useMotionValue(0);
  const fbY = useMotionValue(0);
  if (!ctx) return { x: fbX, y: fbY };
  return ctx;
}

// Convenience re-export so consumers don't need a separate import.
export { motion };
