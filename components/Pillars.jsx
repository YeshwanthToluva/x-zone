"use client";

import { motion } from "framer-motion";
import { Eyebrow } from "./Reveal";
import MaskReveal from "./MaskReveal";
import SpeedLine from "./SpeedLine";

const EASE = [0.16, 1, 0.3, 1];

const GEARS = [
  {
    n: "01",
    title: "Knowledge",
    phase: "Phase 01 · live",
    body: "Notes, papers, tools, the good stuff — filtered by people who actually get it. Stop drowning in random tutorials.",
  },
  {
    n: "02",
    title: "People",
    phase: "Phase 02",
    body: "Find the genuinely skilled. Collaborators, future co-founders, the people who'll vouch for you when it counts.",
  },
  {
    n: "03",
    title: "Interns",
    phase: "Phase 03",
    body: "Referrals, guidance, and ground truth on who's hiring and what the work is really like — before you walk in blind.",
  },
];

export default function Pillars() {
  return (
    <section className="section-pad relative">
      <SpeedLine className="absolute left-0 top-0" />
      <div className="container-x">
        <Eyebrow>// what's inside — in phases</Eyebrow>
        <h2 className="mt-6 max-w-[16ch] font-display text-[clamp(2.2rem,6vw,4.5rem)] leading-[0.95] text-bone">
          <MaskReveal>
            Three gears. One direction<span className="text-red">: up.</span>
          </MaskReveal>
        </h2>

        <div className="mt-16 grid gap-px overflow-hidden border border-line bg-line md:grid-cols-3">
          {GEARS.map((g, i) => (
            <motion.div
              key={g.n}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-12% 0px" }}
              transition={{ duration: 0.7, delay: i * 0.1, ease: EASE }}
              data-cursor
              className="group relative overflow-hidden bg-void p-8 transition-colors duration-300 hover:bg-panel sm:p-10"
            >
              <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-red/10 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full" />
              <span className="absolute right-6 top-6 h-2 w-2 rounded-full bg-line transition-all duration-300 group-hover:bg-red group-hover:shadow-[0_0_14px_rgba(214,40,40,0.8)]" />
              <span className="font-display text-6xl text-bone/15 transition-colors duration-300 group-hover:text-red sm:text-7xl">
                {g.n}
              </span>
              <h3 className="mt-5 font-sans text-2xl font-extrabold text-bone">
                {g.title}
              </h3>
              <p className="mt-3 max-w-[34ch] font-sans text-[15px] leading-relaxed text-bone/65">
                {g.body}
              </p>
              <p className="mt-7 font-mono text-[10px] uppercase tracking-[0.22em] text-ash">
                {g.phase}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
