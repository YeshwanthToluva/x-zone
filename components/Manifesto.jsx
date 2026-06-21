"use client";

import { motion } from "framer-motion";
import { Eyebrow } from "./Reveal";

const EASE = [0.16, 1, 0.3, 1];
const NEGATIONS = ["No titles.", "No committees.", "No posturing."];

const ISNT = ["a club", "a résumé line", "a flex", "a committee with badges"];
const IS = [
  "a room of builders",
  "proof of work",
  "honest signal",
  "merit, full stop",
];

export default function Manifesto() {
  return (
    <section id="manifesto" className="section-pad">
      <div className="container-x">
        <Eyebrow>// the thesis</Eyebrow>

        <div className="mt-8 space-y-1">
          {NEGATIONS.map((line, i) => (
            <motion.h2
              key={line}
              initial={{ opacity: 0, x: -28 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-15% 0px" }}
              transition={{ duration: 0.7, delay: i * 0.12, ease: EASE }}
              className="font-display text-[clamp(2.6rem,9vw,7rem)] leading-[0.92] text-bone"
            >
              {line.replace(".", "")}
              <span className="text-red">.</span>
            </motion.h2>
          ))}
        </div>

        <div className="mt-14 grid gap-12 md:grid-cols-[1.2fr_1fr] md:items-end">
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-15% 0px" }}
            transition={{ duration: 0.8, ease: EASE }}
            className="max-w-[46ch] font-sans text-lg leading-relaxed text-bone/75 sm:text-xl"
          >
            The only currency here is what you bring to the table — a note you
            wrote, a paper that blew your mind, a real question, an honest
            experience. You're not here to perform.{" "}
            <span className="text-bone">
              You're here to get better, and to help others get better with you.
            </span>
          </motion.p>

          <div className="grid grid-cols-2 gap-8">
            <Column label="What it isn't" items={ISNT} muted />
            <Column label="What it is" items={IS} />
          </div>
        </div>
      </div>
    </section>
  );
}

function Column({ label, items, muted = false }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-15% 0px" }}
      transition={{ duration: 0.7, ease: EASE }}
    >
      <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-ash">
        {label}
      </p>
      <ul className="mt-4 space-y-2.5">
        {items.map((it) => (
          <li
            key={it}
            className={`flex items-center gap-2.5 font-sans text-[15px] ${
              muted ? "text-ash line-through decoration-ash/40" : "text-bone"
            }`}
          >
            {!muted && <span className="text-red">▸</span>}
            {it}
          </li>
        ))}
      </ul>
    </motion.div>
  );
}
