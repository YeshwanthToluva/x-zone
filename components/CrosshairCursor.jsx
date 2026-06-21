"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

/**
 * Decorative HUD reticle that lags behind the native cursor.
 * Native cursor stays visible (usability). Desktop + fine-pointer only.
 */
export default function CrosshairCursor() {
  const [enabled, setEnabled] = useState(false);
  const [active, setActive] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 380, damping: 30, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 380, damping: 30, mass: 0.4 });

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (!fine) return;
    setEnabled(true);

    const move = (e) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const t = e.target;
      setActive(!!(t && t.closest && t.closest("[data-cursor]")));
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, [x, y]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[90] -translate-x-1/2 -translate-y-1/2 mix-blend-difference"
      style={{ x: sx, y: sy }}
    >
      <motion.div
        animate={{ scale: active ? 1.8 : 1, opacity: active ? 1 : 0.6 }}
        transition={{ duration: 0.2 }}
        className="relative h-7 w-7"
      >
        <span className="absolute left-1/2 top-0 h-2 w-px -translate-x-1/2 bg-bone" />
        <span className="absolute bottom-0 left-1/2 h-2 w-px -translate-x-1/2 bg-bone" />
        <span className="absolute left-0 top-1/2 h-px w-2 -translate-y-1/2 bg-bone" />
        <span className="absolute right-0 top-1/2 h-px w-2 -translate-y-1/2 bg-bone" />
        <span className="absolute left-1/2 top-1/2 h-1 w-1 -translate-x-1/2 -translate-y-1/2 rounded-full bg-red" />
      </motion.div>
    </motion.div>
  );
}
