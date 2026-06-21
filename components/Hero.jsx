"use client";

import { motion } from "framer-motion";
import WarpCanvas from "./WarpCanvas";
import Magnetic from "./Magnetic";
import { CONFIG } from "@/lib/config";

const EASE = [0.16, 1, 0.3, 1];

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex h-[100svh] min-h-[620px] w-full items-center justify-center overflow-hidden bg-void"
    >
      <WarpCanvas />

      <div className="pointer-events-none absolute inset-0 track-grid opacity-40" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_28%,rgba(10,10,11,0.92)_100%)]" />

      <div className="relative z-10 flex flex-col items-center px-6 text-center">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE }}
          className="font-mono text-[10px] uppercase tracking-[0.32em] text-ash sm:text-[11px]"
        >
          // {CONFIG.college} · a community of builders
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 34 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: EASE, delay: 0.08 }}
          className="mt-5 font-display text-[clamp(4.5rem,19vw,17rem)] leading-[0.8] tracking-tight text-bone text-glow-red"
        >
          X<span className="text-red">—</span>ZONE
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE, delay: 0.32 }}
          className="mt-7 max-w-[34ch] font-sans text-[15px] leading-relaxed text-bone/70 sm:text-lg"
        >
          A community for people who{" "}
          <span className="text-bone">actually build</span> and{" "}
          <span className="text-bone">actually learn.</span>
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE, delay: 0.5 }}
          className="mt-10 flex flex-col items-center gap-4 sm:flex-row"
        >
          <Magnetic strength={0.5}>
            <a
              href={CONFIG.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              data-cursor
              className="btn-redline"
            >
              Enter the Zone
              <span aria-hidden>→</span>
            </a>
          </Magnetic>
          <Magnetic strength={0.35}>
            <a href="#manifesto" data-cursor className="btn-ghost">
              What is this?
            </a>
          </Magnetic>
        </motion.div>
      </div>

      <div className="absolute bottom-7 left-1/2 -translate-x-1/2">
        <div className="flex h-9 w-5 items-start justify-center rounded-full border border-line pt-2">
          <span className="scrollcue h-1.5 w-px bg-bone/60" />
        </div>
      </div>
    </section>
  );
}
