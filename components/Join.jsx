"use client";

import { motion } from "framer-motion";
import { CONFIG } from "@/lib/config";
import Magnetic from "./Magnetic";
import MaskReveal from "./MaskReveal";
import SpeedLine from "./SpeedLine";

const EASE = [0.16, 1, 0.3, 1];

export default function Join() {
  return (
    <section
      id="join"
      className="relative overflow-hidden bg-void py-32 sm:py-44"
    >
      <SpeedLine className="absolute left-0 top-0" />
      <div className="pointer-events-none absolute inset-0 track-grid opacity-30" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-[radial-gradient(ellipse_at_bottom,rgba(214,40,40,0.16),transparent_65%)]" />

      <div className="container-x relative z-10 flex flex-col items-center text-center">
        <p className="eyebrow">// the grid</p>

        <h2 className="mt-7 max-w-[18ch] font-display text-[clamp(2.8rem,9vw,7rem)] leading-[0.88] text-bone text-glow-red">
          <MaskReveal>Pull up. Show the work.</MaskReveal>
        </h2>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.15, ease: EASE }}
          className="mt-12"
        >
          <Magnetic strength={0.5}>
            <a
              href={CONFIG.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              data-cursor
              className="btn-redline text-[15px]"
            >
              Join on WhatsApp
              <span aria-hidden>→</span>
            </a>
          </Magnetic>
        </motion.div>

        <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.2em] text-ash/70">
          everyone already has it. no excuses.
        </p>
      </div>
    </section>
  );
}
