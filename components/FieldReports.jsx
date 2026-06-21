"use client";

import { Eyebrow } from "./Reveal";
import MaskReveal from "./MaskReveal";
import SpeedLine from "./SpeedLine";
import { FIELD_REPORTS } from "@/lib/fieldReports";

const VERDICT = {
  THEATRE: { label: "AI: Theatre", cls: "text-red border-red/50 bg-red/10" },
  EXPERIMENTING: {
    label: "AI: Experimenting",
    cls: "text-bone border-bone/30 bg-bone/5",
  },
  REAL: {
    label: "AI: Real",
    cls: "text-void border-red bg-red",
  },
};

function Card({ r }) {
  const v = VERDICT[r.verdict];
  return (
    <article className="mx-3 flex w-[320px] shrink-0 flex-col justify-between border border-line bg-panel/60 p-6 backdrop-blur-sm transition-colors duration-300 hover:border-red/50">
      <div>
        <div className="flex items-center justify-between gap-3">
          <span
            className={`border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] ${v.cls}`}
          >
            {v.label}
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-ash">
            {r.date}
          </span>
        </div>
        <p className="mt-5 font-sans text-[15px] leading-relaxed text-bone/85">
          “{r.note}”
        </p>
      </div>
      <div className="mt-6 border-t border-line pt-4">
        <p className="font-sans text-sm font-bold text-bone">{r.company}</p>
        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ash">
          {r.role}
        </p>
      </div>
    </article>
  );
}

function Row({ items, reverse = false }) {
  const doubled = [...items, ...items];
  return (
    <div className="marquee-mask relative overflow-hidden py-2">
      <div className={`marquee-track ${reverse ? "rev" : ""}`}>
        {doubled.map((r, i) => (
          <Card key={`${r.company}-${i}`} r={r} />
        ))}
      </div>
    </div>
  );
}

export default function FieldReports() {
  const half = Math.ceil(FIELD_REPORTS.length / 2);
  const rowA = FIELD_REPORTS.slice(0, half);
  const rowB = FIELD_REPORTS.slice(half);

  return (
    <section className="section-pad relative overflow-hidden">
      <SpeedLine className="absolute left-0 top-0" />
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Eyebrow>// field reports — ground truth</Eyebrow>
            <h2 className="mt-6 max-w-[18ch] font-display text-[clamp(2.2rem,6vw,4.5rem)] leading-[0.95] text-bone">
              <MaskReveal>
                Is that company <span className="text-red">actually</span> using
                AI? Now you'll know.
              </MaskReveal>
            </h2>
          </div>
          <p className="max-w-[36ch] font-sans text-[15px] leading-relaxed text-bone/65">
            As members step inside companies, they report what's real —
            observations & patterns,{" "}
            <span className="text-bone">never</span> anyone's confidential info.
            Intel you can't get anywhere else.
          </p>
        </div>

        <div className="mt-8 inline-flex items-center gap-2 border border-line px-3 py-1.5">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-red" />
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-ash">
            sample feed — the real one lives inside
          </span>
        </div>
      </div>

      <div className="relative mt-10">
        <Row items={rowA} />
        <Row items={rowB} reverse />
        {/* edge fades */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-void to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-void to-transparent" />
      </div>
    </section>
  );
}
