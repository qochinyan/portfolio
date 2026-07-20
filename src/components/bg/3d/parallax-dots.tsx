"use client";

import { motion, useTransform, type MotionValue } from "motion/react";
import { useMemo } from "react";
import { useMouse } from "@/components/bg/mouse-provider";

type Dot = { x: number; y: number; s: number; o: number };

function makeDots(seed: number, count: number): Dot[] {
  let r = seed;
  const rand = () => {
    r = (r * 9301 + 49297) % 233280;
    return r / 233280;
  };
  return Array.from({ length: count }, () => ({
    x: rand() * 100,
    y: rand() * 100,
    s: 1 + rand() * 2.5,
    o: 0.18 + rand() * 0.5
  }));
}

function Layer({
  dots,
  depth,
  blur,
  mx,
  my
}: {
  dots: Dot[];
  depth: number;
  blur?: boolean;
  mx: MotionValue<number>;
  my: MotionValue<number>;
}) {
  const tx = useTransform(mx, [-1, 1], [depth, -depth]);
  const ty = useTransform(my, [-1, 1], [depth, -depth]);
  return (
    <motion.div style={{ x: tx, y: ty }} className="absolute inset-0">
      {dots.map((d, j) => (
        <span
          key={j}
          className="absolute rounded-full bg-[hsl(var(--accent))]"
          style={{
            left: `${d.x}%`,
            top: `${d.y}%`,
            width: `${d.s}px`,
            height: `${d.s}px`,
            opacity: d.o,
            filter: blur ? "blur(1px)" : undefined
          }}
        />
      ))}
    </motion.div>
  );
}

// 3-layer parallax dot constellation. Used in Projects.
export function Bg3DParallax() {
  const { x, y } = useMouse();
  const layers = useMemo(
    () => [
      { dots: makeDots(7, 60), depth: 12 },
      { dots: makeDots(31, 40), depth: 26 },
      { dots: makeDots(83, 20), depth: 44, blur: true }
    ],
    []
  );

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      {layers.map((layer, i) => (
        <Layer key={i} dots={layer.dots} depth={layer.depth} blur={layer.blur} mx={x} my={y} />
      ))}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,hsl(var(--background))_82%)]" />
    </div>
  );
}
