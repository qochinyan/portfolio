"use client";

// Diagonal particle stream with motion-blur. Mouse subtly bends the flow.

import { useEffect, useRef } from "react";

export function BgParticles() {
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
    const bgColor = () => `hsl(${cssVar("--background", "30 6% 6%")})`;
    let acc = accent();
    let bg = bgColor();

    type P = { x: number; y: number; vx: number; vy: number; r: number; life: number };
    let parts: P[] = [];

    const resize = () => {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.max(80, Math.floor((w * h) / 7000));
      parts = Array.from({ length: count }, () => spawn());
    };

    function spawn(): P {
      return {
        x: Math.random() * w - w * 0.4,
        y: Math.random() * h - h * 0.4,
        vx: 0.4 + Math.random() * 1.4,
        vy: 0.4 + Math.random() * 1.0,
        r: 0.5 + Math.random() * 1.6,
        life: 0
      };
    }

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

    const tick = () => {
      // Trail effect — fade-paint the canvas with bg color instead of clear
      ctx.fillStyle = `${bg}`;
      ctx.globalAlpha = 0.12;
      ctx.fillRect(0, 0, w, h);
      ctx.globalAlpha = 1;

      for (const p of parts) {
        p.life += 1;
        p.x += p.vx + mx * 0.6;
        p.y += p.vy + my * 0.5;

        if (p.x > w + 40 || p.y > h + 40) {
          p.x = Math.random() * w - w * 0.3;
          p.y = -Math.random() * h * 0.5;
          p.life = 0;
        }

        const op = 0.18 + Math.min(0.7, p.life / 70) * 0.5;
        ctx.fillStyle = `hsla(${acc} / ${op})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // vignette fade at edges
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
      bg = bgColor();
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
