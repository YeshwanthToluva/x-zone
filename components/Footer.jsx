import { CONFIG } from "@/lib/config";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-void">
      <div className="container-x flex flex-col items-center justify-between gap-4 py-8 sm:flex-row">
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-ash">
          X<span className="text-red">—</span>ZONE © {CONFIG.year} ·{" "}
          {CONFIG.college}
        </p>
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ash/60">
          built dangerously well. this site is exhibit A.
        </p>
      </div>
    </footer>
  );
}
