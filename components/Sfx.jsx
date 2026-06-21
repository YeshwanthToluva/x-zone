"use client";

import { useEffect, useRef, useState } from "react";
import {
  initSfx,
  setSfxEnabled,
  playClick,
  playHover,
  playEnter,
} from "@/lib/sfx";

const INTERACTIVE = "a, button, [data-cursor]";

export default function Sfx() {
  const [muted, setMuted] = useState(false);
  const mutedRef = useRef(false);

  useEffect(() => {
    const stored = localStorage.getItem("xz_muted") === "1";
    setMuted(stored);
    mutedRef.current = stored;
    setSfxEnabled(!stored);

    const onFirst = () => {
      initSfx();
      window.removeEventListener("pointerdown", onFirst);
      window.removeEventListener("keydown", onFirst);
    };
    window.addEventListener("pointerdown", onFirst);
    window.addEventListener("keydown", onFirst);

    let lastHover = 0;
    const onOver = (e) => {
      if (mutedRef.current) return;
      const el = e.target?.closest?.(INTERACTIVE);
      if (!el) return;
      const now = performance.now();
      if (now - lastHover < 70) return;
      lastHover = now;
      playHover();
    };
    const onDown = (e) => {
      if (mutedRef.current) return;
      const el = e.target?.closest?.(INTERACTIVE);
      if (!el) return;
      // primary CTAs get the deeper "enter" sound
      if (el.classList.contains("btn-redline")) playEnter();
      else playClick();
    };

    window.addEventListener("pointerover", onOver);
    window.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("pointerdown", onFirst);
      window.removeEventListener("keydown", onFirst);
      window.removeEventListener("pointerover", onOver);
      window.removeEventListener("pointerdown", onDown);
    };
  }, []);

  const toggle = () => {
    const v = !muted;
    setMuted(v);
    mutedRef.current = v;
    setSfxEnabled(!v);
    localStorage.setItem("xz_muted", v ? "1" : "0");
    if (!v) {
      initSfx();
      playClick();
    }
  };

  return (
    <button
      onClick={toggle}
      aria-pressed={!muted}
      className="fixed bottom-6 left-6 z-40 hidden items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-bone/60 transition-colors hover:text-bone md:flex"
    >
      <span className="flex h-3 items-end gap-[2px]">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className={`w-[2px] transition-all duration-300 ${
              muted ? "h-[3px] bg-bone/30" : "bg-red"
            }`}
            style={
              muted ? undefined : { height: `${5 + i * 3}px` }
            }
          />
        ))}
      </span>
      sfx {muted ? "off" : "on"}
    </button>
  );
}
