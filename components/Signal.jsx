"use client";

import { motion } from "framer-motion";
import { Eyebrow } from "./Reveal";
import MaskReveal from "./MaskReveal";
import SpeedLine from "./SpeedLine";
import { SIGNAL } from "@/lib/signal";
import { CONFIG } from "@/lib/config";

const EASE = [0.16, 1, 0.3, 1];

export default function Signal() {
  return (
    <section id="signal" className="section-pad relative">
      <SpeedLine className="absolute left-0 top-0" />
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Eyebrow>// the signal — what&apos;s worth your attention</Eyebrow>
            <h2 className="mt-6 max-w-[18ch] font-display text-[clamp(2.2rem,6vw,4.5rem)] leading-[0.95] text-bone">
              <MaskReveal>
                The good stuff, <span className="text-red">filtered.</span>
              </MaskReveal>
            </h2>
          </div>
          <p className="max-w-[34ch] font-sans text-[15px] leading-relaxed text-bone/60">
            Hot takes, new models, papers worth your time — curated and
            opinionated.{" "}
            <span className="text-bone">The room keeps it current.</span>
          </p>
        </div>

        <div className="mt-12 border-t border-line">
          {SIGNAL.map((s, i) => {
            const ext = !!s.link;
            const href = s.link || CONFIG.whatsappUrl;
            return (
              <motion.a
                key={s.title}
                href={href}
                target="_blank"
                rel="noreferrer"
                data-cursor
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-8% 0px" }}
                transition={{ duration: 0.55, delay: (i % 6) * 0.06, ease: EASE }}
                className="group relative flex flex-col gap-3 overflow-hidden border-b border-line py-6 transition-colors duration-300 hover:bg-panel/50 sm:flex-row sm:items-center sm:gap-8"
              >
                <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-red/10 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full" />
                <span className="w-8 shrink-0 font-mono text-[11px] text-red/70">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="w-[110px] shrink-0">
                  <span className="border border-red/40 px-2 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-red">
                    {s.tag}
                  </span>
                </span>
                <span className="flex-1">
                  <span className="block font-sans text-lg font-extrabold text-bone transition-transform duration-300 group-hover:translate-x-1 sm:text-xl">
                    {s.title}
                  </span>
                  <span className="mt-1 block max-w-[62ch] font-sans text-[14px] leading-snug text-bone/55">
                    {s.take}
                  </span>
                </span>
                <span className="shrink-0 self-start font-mono text-[10px] uppercase tracking-[0.18em] text-bone/40 transition-colors group-hover:text-red sm:self-center">
                  [{ext ? "read" : "discuss"}] →
                </span>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
