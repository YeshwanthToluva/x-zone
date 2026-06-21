"use client";

import { useEffect, useState } from "react";
import { CONFIG } from "@/lib/config";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled
          ? "border-b border-line bg-void/80 backdrop-blur-md"
          : "border-b border-transparent"
      }`}
    >
      <nav className="container-x flex h-16 items-center justify-between">
        <a
          href="#top"
          data-cursor
          className="font-mono text-[13px] uppercase tracking-[0.3em] text-bone"
        >
          X<span className="text-red">—</span>ZONE
        </a>
        <a
          href={CONFIG.whatsappUrl}
          target="_blank"
          rel="noreferrer"
          data-cursor
          className="group flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-bone/80 transition-colors hover:text-bone"
        >
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-red" />
          Join
          <span className="text-red transition-transform duration-300 group-hover:translate-x-1">
            →
          </span>
        </a>
      </nav>
    </header>
  );
}
