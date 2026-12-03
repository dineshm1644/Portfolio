"use client";

import { TECH_ROW_A, TECH_ROW_B } from "@/lib/constants";

function Row({ items, reverse = false }: { items: readonly string[]; reverse?: boolean }) {
  const doubled = [...items, ...items];
  return (
    <div className="marquee-mask overflow-hidden">
      <div
        className={`flex gap-3 w-max ${reverse ? "animate-marquee-reverse" : "animate-marquee"}`}
      >
        {doubled.map((tech, i) => (
          <div
            key={`${tech}-${i}`}
            className="group flex items-center gap-2.5 px-4 py-2 rounded-full glass hover:border-violet/40 hover:bg-white/[0.06] transition-all duration-300 whitespace-nowrap"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-violet to-cyan opacity-60 group-hover:opacity-100 group-hover:shadow-[0_0_10px_rgba(34,211,238,0.8)] transition-all" />
            <span className="text-xs font-mono text-zinc-400 group-hover:text-white transition-colors">
              {tech}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function TechMarquee() {
  return (
    <div className="marquee-pause relative py-8 space-y-3">
      <Row items={TECH_ROW_A} />
      <Row items={TECH_ROW_B} reverse />
    </div>
  );
}
