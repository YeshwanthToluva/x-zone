"use client";

import { useState } from "react";
import { useScroll, useSpring, useMotionValueEvent } from "framer-motion";

/**
 * Scroll progress reimagined as an engine tachometer.
 * Desktop only — on mobile a slim top redline bar is used instead.
 */
export default function RPMGauge() {
  const { scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
    restDelta: 0.001,
  });
  const [rpm, setRpm] = useState(0);
  const [p, setP] = useState(0);

  useMotionValueEvent(smooth, "change", (v) => {
    setP(v);
    setRpm(Math.round(v * 9 * 10) / 10);
  });

  // arc geometry: 270° sweep
  const R = 34;
  const C = 2 * Math.PI * R;
  const SWEEP = 0.75; // 270deg
  const dash = C * SWEEP;
  const offset = dash * (1 - p);
  const redline = p > 0.82;

  return (
    <div className="pointer-events-none fixed bottom-6 right-6 z-40 hidden md:block">
      <div className="relative h-[92px] w-[92px]">
        <svg viewBox="0 0 92 92" className="h-full w-full -rotate-[135deg]">
          <circle
            cx="46"
            cy="46"
            r={R}
            fill="none"
            stroke="rgba(245,244,240,0.10)"
            strokeWidth="3"
            strokeDasharray={`${dash} ${C}`}
            strokeLinecap="round"
          />
          <circle
            cx="46"
            cy="46"
            r={R}
            fill="none"
            stroke={redline ? "#ff3b30" : "#d62828"}
            strokeWidth="3"
            strokeDasharray={`${dash} ${C}`}
            strokeDashoffset={offset}
            strokeLinecap="round"
            style={{
              filter: redline
                ? "drop-shadow(0 0 6px rgba(255,59,48,0.8))"
                : "none",
              transition: "stroke 0.2s linear",
            }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center rotate-0">
          <span
            className={`font-display text-xl leading-none ${
              redline ? "text-red-hot" : "text-bone"
            }`}
          >
            {rpm.toFixed(1)}
          </span>
          <span className="mt-1 font-mono text-[8px] uppercase tracking-[0.2em] text-ash">
            ×1000 rpm
          </span>
        </div>
      </div>
      <p
        className={`mt-1 text-center font-mono text-[8px] uppercase tracking-[0.25em] ${
          redline ? "text-red-hot" : "text-ash/60"
        }`}
      >
        {redline ? "redline" : "scroll"}
      </p>
    </div>
  );
}

export function MobileRedlineBar() {
  const { scrollYProgress } = useScroll();
  const [p, setP] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (v) => setP(v));
  return (
    <div className="fixed inset-x-0 top-0 z-[55] h-[2px] bg-transparent md:hidden">
      <div
        className="h-full origin-left bg-red"
        style={{ transform: `scaleX(${p})` }}
      />
    </div>
  );
}
