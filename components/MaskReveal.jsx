"use client";

import { motion } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1];

/** Heading text slides up from behind a mask on scroll-in. Works with accents. */
export default function MaskReveal({ children, delay = 0, className = "" }) {
  return (
    <span className={`block overflow-hidden pb-[0.12em] ${className}`}>
      <motion.span
        className="block"
        initial={{ y: "115%" }}
        whileInView={{ y: 0 }}
        viewport={{ once: true, margin: "-12% 0px" }}
        transition={{ duration: 0.85, delay, ease: EASE }}
      >
        {children}
      </motion.span>
    </span>
  );
}
