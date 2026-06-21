"use client";

import { motion } from "framer-motion";
import { Eyebrow } from "./Reveal";

const EASE = [0.16, 1, 0.3, 1];

export default function Origin() {
  return (
    <section className="section-pad relative overflow-hidden border-t border-line">
      {/* portal ring */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -z-0 h-[120vw] w-[120vw] max-h-[900px] max-w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-red/10" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 -z-0 h-[70vw] w-[70vw] max-h-[520px] max-w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-red/15 [box-shadow:0_0_120px_rgba(214,40,40,0.18)_inset]" />

      <div className="container-x relative z-10 flex flex-col items-center text-center">
        <Eyebrow>// origin</Eyebrow>

        <motion.blockquote
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15% 0px" }}
          transition={{ duration: 0.85, ease: EASE }}
          className="mt-8 max-w-[20ch] font-display text-[clamp(2.4rem,7vw,5.5rem)] leading-[0.95] text-bone"
        >
          You don't enter the zone to{" "}
          <span className="text-stroke">coast.</span> You enter to{" "}
          <span className="text-red text-glow-red">level up.</span>
        </motion.blockquote>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15% 0px" }}
          transition={{ duration: 0.8, delay: 0.15, ease: EASE }}
          className="mt-10 max-w-[58ch] font-sans text-base leading-relaxed text-bone/70 sm:text-lg"
        >
          The name comes from the anime{" "}
          <span className="text-bone">Idaten Jump</span> — the X-Zone is the
          world riders are pulled into to compete, learn, and trade skills, and
          come out faster. That's the whole idea. Surrounded by people doing the
          same, the only competition is against who you were yesterday.
        </motion.p>
      </div>
    </section>
  );
}
