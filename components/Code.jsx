"use client";

import { motion } from "framer-motion";
import { Eyebrow } from "./Reveal";
import MaskReveal from "./MaskReveal";
import SpeedLine from "./SpeedLine";

const EASE = [0.16, 1, 0.3, 1];

const RULES = [
  ["01", "Bring substance", "Links, notes, real questions, real experience."],
  ["02", "Debate ideas, never people", "Disagree hard. Stay kind."],
  ["03", "Credit your sources", "Share where you learned it."],
  ["04", "Unfiltered ≠ unkind", "Honesty is welcome. Cheap shots aren't."],
  ["05", "No spam, no titles, no flexing", "Show the work instead."],
];

export default function Code() {
  return (
    <section className="section-pad relative">
      <SpeedLine className="absolute left-0 top-0" />
      <div className="container-x">
        <Eyebrow>// the code</Eyebrow>
        <h2 className="mt-6 font-display text-[clamp(2.2rem,6vw,4.5rem)] leading-[0.95] text-bone">
          <MaskReveal>
            Five rules. That's the whole rulebook
            <span className="text-red">.</span>
          </MaskReveal>
        </h2>

        <div className="mt-14 border-t border-line">
          {RULES.map(([n, title, sub], i) => (
            <motion.div
              key={n}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.55, delay: i * 0.06, ease: EASE }}
              data-cursor
              className="group flex items-baseline gap-6 border-b border-line py-6 transition-colors duration-300 hover:bg-panel/50 sm:gap-10"
            >
              <span className="font-mono text-sm text-red">{n}</span>
              <div className="flex flex-1 flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                <h3 className="font-sans text-xl font-extrabold text-bone transition-transform duration-300 group-hover:translate-x-1 sm:text-2xl">
                  {title}
                </h3>
                <p className="font-sans text-[15px] text-bone/55">{sub}</p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
