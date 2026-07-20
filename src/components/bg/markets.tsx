"use client";

// "Markets" — trading. Stylised chart-line stream flowing across with candle
// pulses. Canvas, ~4kb.

import { useEffect, useRef } from "react";

export function BgMarkets() {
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

    const accent = () =>
      getComputedStyle(document.documentElement).getPropertyValue("--accent").trim() || "16 78% 50%";
    let acc = accent();

    // 3 stacked stylised series
    type Series = { points: number[]; offset: number; speed: number; amp: number; mid: number };
    let series: Series[] = [];

    const resize = () => {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const segments = 90;
      series = [
        { points: noise(segments, 0.6), offset: 0, speed: 0.34, amp: h * 0.18, mid: h * 0.5 },
        { points: noise(segments, 0.4), offset: 0, speed: 0.22, amp: h * 0.1, mid: h * 0.62 },
        { points: noise(segments, 0.3), offset: 0, speed: 0.14, amp: h * 0.06, mid: h * 0.35 }
      ];
    };

    function noise(n: number, smoothness: number) {
      const arr: number[] = [];
      let v = 0;
      for (let i = 0; i < n; i++) {
        v = v * smoothness + (Math.random() - 0.5) * (1 - smoothness) * 2;
        arr.push(v);
      }
      return arr;
    }

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(50, now - last);
      last = now;
      ctx.clearRect(0, 0, w, h);

      // chart series — scale speed by width so perceived velocity is the same
      // across desktop and mobile (segment width = w / segments, so smaller w
      // would otherwise cause faster wraps).
      const widthFactor = Math.max(0.35, w / 1400);
      for (let s = 0; s < series.length; s++) {
        const ser = series[s];
        ser.offset += ser.speed * 0.04 * dt * widthFactor;
        if (ser.offset > w / (ser.points.length - 1)) {
          ser.offset = 0;
          ser.points.push((Math.random() - 0.5) * 2);
          ser.points.shift();
        }
        const step = w / (ser.points.length - 1);

        ctx.lineWidth = s === 0 ? 1.3 : 0.7;
        ctx.strokeStyle = `hsla(${acc} / ${s === 0 ? 0.45 : 0.15})`;
        ctx.beginPath();
        for (let i = 0; i < ser.points.length; i++) {
          const x = i * step - ser.offset;
          const y = ser.mid + ser.points[i] * ser.amp;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();

        if (s === 0) {
          // glow head dot at the right edge
          const last = ser.points[ser.points.length - 1];
          const y = ser.mid + last * ser.amp;
          const grad = ctx.createRadialGradient(w - 10, y, 0, w - 10, y, 10);
          grad.addColorStop(0, `hsla(${acc} / 1)`);
          grad.addColorStop(1, `hsla(${acc} / 0)`);
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(w - 10, y, 10, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // edge fade
      const mask = ctx.createLinearGradient(0, 0, 0, h);
      mask.addColorStop(0, "rgba(0,0,0,0)");
      mask.addColorStop(0.15, "rgba(0,0,0,1)");
      mask.addColorStop(0.85, "rgba(0,0,0,1)");
      mask.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = mask;
      ctx.globalCompositeOperation = "destination-in";
      ctx.fillRect(0, 0, w, h);
      ctx.globalCompositeOperation = "source-over";

      if (!reduce) raf = requestAnimationFrame(tick);
    };

    if (!reduce) raf = requestAnimationFrame(tick);
    else tick(performance.now());

    const themeObs = new MutationObserver(() => {
      acc = accent();
    });
    themeObs.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      themeObs.disconnect();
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
