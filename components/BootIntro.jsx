"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const LINES = [
  "> initializing x-zone",
  "> loading founding grid ...",
  "> stripping titles ...",
  "> redline engaged",
];

export default function BootIntro() {
  const [show, setShow] = useState(false);
  const [step, setStep] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const seen = sessionStorage.getItem("xz_boot");
    if (reduce || seen) return;

    setShow(true);
    sessionStorage.setItem("xz_boot", "1");
    document.body.style.overflow = "hidden";

    const timers = LINES.map((_, i) =>
      setTimeout(() => setStep(i + 1), 220 + i * 240)
    );
    const end = setTimeout(() => {
      setShow(false);
      document.body.style.overflow = "";
    }, 1500);

    return () => {
      timers.forEach(clearTimeout);
      clearTimeout(end);
      document.body.style.overflow = "";
    };
  }, []);

  const skip = () => {
    setShow(false);
    document.body.style.overflow = "";
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="boot"
          onClick={skip}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-void"
        >
          <div className="w-full max-w-sm px-8">
            <div className="space-y-1.5 font-mono text-[13px] text-bone/80">
              {LINES.slice(0, step).map((l, i) => (
                <div key={i} className="flex items-center gap-2">
                  <span
                    className={
                      i === step - 1 && l.includes("redline")
                        ? "text-red"
                        : "text-ash"
                    }
                  >
                    {l}
                  </span>
                  {i === step - 1 && (
                    <span className="cursor-blink text-red">▌</span>
                  )}
                </div>
              ))}
            </div>
            <div className="mt-6 h-px w-full overflow-hidden bg-line">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.3, ease: "easeInOut" }}
                style={{ originX: 0 }}
                className="h-full bg-red"
              />
            </div>
            <p className="mt-4 text-center font-mono text-[10px] uppercase tracking-[0.25em] text-ash/60">
              tap to skip
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
