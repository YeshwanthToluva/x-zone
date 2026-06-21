"use client";

import { motion } from "framer-motion";

/** A hairline divider with a red glow that streaks across when scrolled into view. */
export default function SpeedLine({ className = "" }) {
  return (
    <div
      className={`relative h-px w-full overflow-hidden bg-line ${className}`}
    >
      <motion.div
        initial={{ x: "-110%" }}
        whileInView={{ x: "320%" }}
        viewport={{ once: true, margin: "-8% 0px" }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-red to-transparent [box-shadow:0_0_14px_rgba(214,40,40,0.7)]"
      />
    </div>
  );
}
