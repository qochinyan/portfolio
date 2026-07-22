"use client";

// Wireframe wave — 3D wave surface, mouse warps amplitude/phase.

import { useEffect, useRef } from "react";

export function BgWave() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let w = 0;
    let h = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const cssVar = (n: string, f: string) =>
      getComputedStyle(document.documentElement).getPropertyValue(n).trim() || f;
    const accent = () => cssVar("--accent", "16 78% 50%");
    let acc = accent();

    const resize = () => {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    let mx = 0;
    let my = 0;
    const onMove = (e: MouseEvent) => {
      const r = canvas.getBoundingClientRect();
      mx = (e.clientX - r.left) / r.width - 0.5;
      my = (e.clientY - r.top) / r.height - 0.5;
    };
    canvas.addEventListener("mousemove", onMove, { passive: true });

    let t = 0;

    const tick = () => {
      t += 0.012;
      ctx.clearRect(0, 0, w, h);

      const cols = 36;
      const rows = 18;
      const stepX = w / cols;
      const fovY = h * 0.55;
      const horizon = h * 0.62 + my * 30;
      const amp = 26 + Math.abs(mx) * 24;

      // build a grid of (sx, sy)
      const pts: { x: number; y: number }[][] = [];
      for (let j = 0; j <= rows; j++) {
        const row: { x: number; y: number }[] = [];
        const depth = j / rows; // 0=closest, 1=farthest
        const z = 0.4 + depth * 5;
        const yBase = horizon + (1 - depth) * (h - horizon) * 0.9;
        for (let i = 0; i <= cols; i++) {
          const x = i * stepX;
          const wave =
            Math.sin((x * 0.012) + t + j * 0.4) * amp +
            Math.cos((x * 0.006) - t * 0.7 + j * 0.7) * amp * 0.4;
          const sx = (x - w / 2) / z + w / 2;
          const sy = yBase - wave * (1 - depth * 0.4);
          row.push({ x: sx, y: sy });
        }
        pts.push(row);
      }

      // draw lines (rows)
      for (let j = 0; j <= rows; j++) {
        const op = 0.05 + (1 - j / rows) * 0.18;
        ctx.strokeStyle = `hsla(${acc} / ${op})`;
        ctx.lineWidth = j === rows ? 1 : 0.6;
        ctx.beginPath();
        for (let i = 0; i <= cols; i++) {
          const p = pts[j][i];
          if (i === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        }
        ctx.stroke();
      }
      // columns
      for (let i = 0; i <= cols; i++) {
        const op = 0.04 + 0.04;
        ctx.strokeStyle = `hsla(${acc} / ${op})`;
        ctx.lineWidth = 0.5;
        ctx.beginPath();
        for (let j = 0; j <= rows; j++) {
          const p = pts[j][i];
          if (j === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        }
        ctx.stroke();
      }

      // top mask
      ctx.fillStyle = "rgba(0,0,0,1)";
      ctx.globalCompositeOperation = "destination-in";
      const mask = ctx.createLinearGradient(0, 0, 0, h);
      mask.addColorStop(0, "rgba(0,0,0,0)");
      mask.addColorStop(0.35, "rgba(0,0,0,1)");
      mask.addColorStop(1, "rgba(0,0,0,1)");
      ctx.fillStyle = mask;
      ctx.fillRect(0, 0, w, h);
      ctx.globalCompositeOperation = "source-over";

      if (!reduce) raf = requestAnimationFrame(tick);
    };
    if (!reduce) raf = requestAnimationFrame(tick);
    else tick();

    const themeObs = new MutationObserver(() => {
      acc = accent();
    });
    themeObs.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      themeObs.disconnect();
      canvas.removeEventListener("mousemove", onMove);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden
      className="pointer-events-none absolute inset-0 -z-10 h-full w-full"
    />
  );
}
