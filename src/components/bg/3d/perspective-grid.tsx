"use client";

import { motion, useTransform } from "motion/react";
import { useMouse } from "@/components/bg/mouse-provider";

// Perspective floor grid receding into 3D — pitches with cursor. Used in Experience.
export function Bg3DPerspectiveGrid() {
  const { x, y } = useMouse();
  const rx = useTransform(y, [-1, 1], [62, 78]);
  const ry = useTransform(x, [-1, 1], [-6, 6]);

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      style={{ perspective: 800 }}
    >
      <motion.div
        style={{
          rotateX: rx,
          rotateY: ry,
          transformStyle: "preserve-3d",
          transformOrigin: "center 75%"
        }}
        className="absolute inset-x-[-30%] top-[40%] h-[180%]"
      >
        <div
          className="h-full w-full"
          style={{
            backgroundImage:
              "linear-gradient(hsl(var(--accent)/0.22) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--accent)/0.18) 1px, transparent 1px)",
            backgroundSize: "80px 80px",
            maskImage:
              "linear-gradient(to bottom, transparent 0%, black 30%, black 70%, transparent 100%)"
          }}
        />
      </motion.div>

      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,hsl(var(--background))_0%,transparent_25%,transparent_75%,hsl(var(--background))_100%)]" />
    </div>
  );
}
