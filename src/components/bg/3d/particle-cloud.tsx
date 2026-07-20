"use client";

// True 3D point-cloud — cursor rotates the camera. Used in Stack.

import { useEffect, useRef } from "react";

type P = { x: number; y: number; z: number };

export function Bg3DParticleCloud() {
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
    const cssVar = (name: string, fallback: string) =>
      getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback;
    const accent = () => cssVar("--accent", "16 78% 50%");
    const bgColor = () => `hsl(${cssVar("--background", "30 6% 6%")})`;
    let acc = accent();
    let bg = bgColor();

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

    // Build a sphere-ish cloud
    const COUNT = 280;
    const radius = 200;
    const pts: P[] = Array.from({ length: COUNT }, () => {
      // Random point inside a sphere via rejection
      let x = 0;
      let y = 0;
      let z = 0;
      while (true) {
        x = (Math.random() - 0.5) * 2;
        y = (Math.random() - 0.5) * 2;
        z = (Math.random() - 0.5) * 2;
        if (x * x + y * y + z * z <= 1) break;
      }
      return { x: x * radius, y: y * radius, z: z * radius };
    });

    // Mouse rotation targets
    let targetYaw = 0;
    let targetPitch = 0;
    let yaw = 0;
    let pitch = 0;
    const onMove = (e: MouseEvent) => {
      targetYaw = (e.clientX / window.innerWidth - 0.5) * 1.2;
      targetPitch = (e.clientY / window.innerHeight - 0.5) * 0.9;
    };
    window.addEventListener("mousemove", onMove, { passive: true });

    let autoT = 0;
    const tick = () => {
      autoT += 0.0035;
      yaw += (targetYaw - yaw) * 0.05 + 0.0015;
      pitch += (targetPitch - pitch) * 0.05;
      const cosY = Math.cos(yaw);
      const sinY = Math.sin(yaw);
      const cosP = Math.cos(pitch);
      const sinP = Math.sin(pitch);

      ctx.clearRect(0, 0, w, h);
      const cx = w / 2;
      const cy = h / 2;
      const f = 520; // focal length

      for (const p of pts) {
        // rotate around Y, then X
        const x1 = p.x * cosY - p.z * sinY;
        const z1 = p.x * sinY + p.z * cosY;
        const y1 = p.y * cosP - z1 * sinP;
        const z2 = p.y * sinP + z1 * cosP;

        const scale = f / (f + z2 + 280);
        if (scale <= 0) continue;
        const sx = cx + x1 * scale;
        const sy = cy + y1 * scale;
        const r = Math.max(0.4, 1.6 * scale);
        const op = Math.max(0.05, Math.min(0.85, scale * 0.95));

        ctx.fillStyle = `hsla(${acc} / ${op})`;
        ctx.beginPath();
        ctx.arc(sx, sy, r, 0, Math.PI * 2);
        ctx.fill();
      }

      // very subtle vignette
      const mask = ctx.createRadialGradient(cx, cy, h / 4, cx, cy, h);
      mask.addColorStop(0, "rgba(0,0,0,0)");
      mask.addColorStop(1, bg);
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
      window.removeEventListener("mousemove", onMove);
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
