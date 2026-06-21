"use client";

import { useEffect, useRef } from "react";

/**
 * Warp-speed starfield emanating from a vanishing point.
 * The vanishing point eases toward the cursor — "entering the zone".
 * Gated for perf: fewer streaks on mobile, static on reduced-motion.
 */
export default function WarpCanvas() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isMobile = window.matchMedia("(max-width: 768px)").matches;
    const COUNT = isMobile ? 80 : 230;

    let w = 0;
    let h = 0;
    let cx = 0;
    let cy = 0;
    let dpr = 1;
    let stars = [];
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cx = w / 2;
      cy = h / 2;
    }

    function spawn() {
      return {
        angle: Math.random() * Math.PI * 2,
        dist: Math.random() * (Math.min(w, h) * 0.12),
        speed: 0.5 + Math.random() * 1.9,
        red: Math.random() < 0.12,
      };
    }

    function init() {
      stars = Array.from({ length: COUNT }, spawn);
    }

    resize();
    init();

    let raf;
    function frame() {
      mouse.x += (mouse.tx - mouse.x) * 0.05;
      mouse.y += (mouse.ty - mouse.y) * 0.05;
      const vx = cx + mouse.x;
      const vy = cy + mouse.y;

      // motion-blur trail
      ctx.fillStyle = "rgba(10,10,11,0.28)";
      ctx.fillRect(0, 0, w, h);

      const edge = Math.max(w, h) * 0.62;
      for (const s of stars) {
        const prev = s.dist;
        s.dist += s.speed * (1 + s.dist * 0.013);
        const cos = Math.cos(s.angle);
        const sin = Math.sin(s.angle);
        const x1 = vx + cos * prev;
        const y1 = vy + sin * prev;
        const x2 = vx + cos * s.dist;
        const y2 = vy + sin * s.dist;
        const a = Math.min(1, s.dist / edge);
        ctx.strokeStyle = s.red
          ? `rgba(255,59,48,${0.75 * a})`
          : `rgba(245,244,240,${0.5 * a})`;
        ctx.lineWidth = s.red ? 1.7 : 1.1;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();

        if (x2 < -60 || x2 > w + 60 || y2 < -60 || y2 > h + 60) {
          Object.assign(s, spawn());
          s.dist = Math.random() * 30;
        }
      }
      raf = requestAnimationFrame(frame);
    }

    function onMove(e) {
      const rect = canvas.getBoundingClientRect();
      mouse.tx = (e.clientX - rect.left - cx) * 0.22;
      mouse.ty = (e.clientY - rect.top - cy) * 0.22;
    }

    if (reduce) {
      // single static field, no animation
      ctx.fillStyle = "#0a0a0b";
      ctx.fillRect(0, 0, w, h);
      const radius = Math.max(w, h) * 0.5;
      for (const s of stars) {
        const d = Math.random() * radius;
        const x = cx + Math.cos(s.angle) * d;
        const y = cy + Math.sin(s.angle) * d;
        ctx.fillStyle = s.red
          ? "rgba(255,59,48,0.5)"
          : "rgba(245,244,240,0.35)";
        ctx.fillRect(x, y, 1.4, 1.4);
      }
    } else {
      raf = requestAnimationFrame(frame);
      if (!isMobile) window.addEventListener("pointermove", onMove);
    }

    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      className="absolute inset-0 h-full w-full"
      aria-hidden="true"
    />
  );
}
