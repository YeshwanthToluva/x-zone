"use client";

import { motion } from "framer-motion";
import { Eyebrow } from "./Reveal";
import MaskReveal from "./MaskReveal";
import SpeedLine from "./SpeedLine";
import { UNIX } from "@/lib/unix";

const EASE = [0.16, 1, 0.3, 1];

export default function Terminal() {
  return (
    <section id="unix" className="section-pad relative">
      <SpeedLine className="absolute left-0 top-0" />
      <div className="container-x">
        <Eyebrow>// off the clock — unix &amp; ricing</Eyebrow>
        <h2 className="mt-6 max-w-[22ch] font-display text-[clamp(2.2rem,6vw,4.5rem)] leading-[0.95] text-bone">
          <MaskReveal>
            Ricing, distros &amp; the eternal{" "}
            <span className="text-red">distro war.</span>
          </MaskReveal>
        </h2>
        <p className="mt-5 max-w-[52ch] font-sans text-[15px] leading-relaxed text-bone/60">
          Builders tinker after hours too. Show your setup, steal good config,
          argue about distros.{" "}
          <span className="text-bone">(Arch, btw.)</span>
        </p>

        <div className="mt-12 grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {UNIX.map((u, i) => (
            <motion.div
              key={u.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.6, delay: (i % 6) * 0.08, ease: EASE }}
              data-cursor
              className="group relative overflow-hidden bg-void p-7 transition-colors duration-300 hover:bg-panel"
            >
              <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-red/10 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full" />
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-red">
                {u.tag}
              </span>
              <h3 className="mt-3 font-sans text-xl font-extrabold text-bone">
                <span className="font-mono text-red/60">${" "}</span>
                {u.title}
              </h3>
              <p className="mt-2 font-sans text-[14px] leading-relaxed text-bone/60">
                {u.take}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
