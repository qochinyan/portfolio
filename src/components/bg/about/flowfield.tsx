"use client";

// FlowField — tiny arrows oriented by a Perlin-like noise field, drifting.
// Mouse rotates the whole field gently.

import { useEffect, useRef } from "react";

export function BgFlowField() {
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

    // simple value noise via sin trick — good enough for visual flow
    const noise = (x: number, y: number, t: number) =>
      Math.sin(x * 0.013 + t * 0.6) * Math.cos(y * 0.011 + t * 0.4) +
      0.5 * Math.sin((x + y) * 0.007 + t);

    const step = 28;
    const len = 12;
    let t = 0;

    const tick = () => {
      t += 0.006;
      ctx.clearRect(0, 0, w, h);

      const tilt = mx * 0.3 + my * 0.2;
      ctx.lineCap = "round";
      ctx.lineWidth = 1;

      for (let y = 0; y < h; y += step) {
        for (let x = 0; x < w; x += step) {
          const n = noise(x, y, t);
          const ang = n * Math.PI + tilt;
          const dx = Math.cos(ang) * len;
          const dy = Math.sin(ang) * len;
          const op = 0.1 + 0.25 * Math.abs(n);

          ctx.strokeStyle = `hsla(${acc} / ${op})`;
          ctx.beginPath();
          ctx.moveTo(x - dx / 2, y - dy / 2);
          ctx.lineTo(x + dx / 2, y + dy / 2);
          ctx.stroke();

          // head dot
          ctx.fillStyle = `hsla(${acc} / ${op * 0.9})`;
          ctx.beginPath();
          ctx.arc(x + dx / 2, y + dy / 2, 1.1, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // vignette
      const mask = ctx.createRadialGradient(w / 2, h / 2, h / 3, w / 2, h / 2, h);
      mask.addColorStop(0, "rgba(0,0,0,0)");
      mask.addColorStop(1, "rgba(0,0,0,1)");
      ctx.fillStyle = mask;
      ctx.globalCompositeOperation = "destination-in";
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
