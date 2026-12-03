"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { Layers, FileSpreadsheet, PhoneCall, Shield, Smartphone, Plug, Sparkles, type LucideIcon } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { HIGHLIGHTS, type Highlight } from "@/lib/constants";

const ICONS: Record<string, LucideIcon> = { Layers, FileSpreadsheet, PhoneCall, Shield, Smartphone, Plug, Sparkles };
const ease = [0.22, 1, 0.36, 1] as const;

function Tile({ item, i }: { item: Highlight; i: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const Icon = ICONS[item.icon] ?? Sparkles;

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      initial={{ opacity: 0, y: 30, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ delay: (i % 4) * 0.08, duration: 0.6, ease }}
      whileHover={{ y: -4 }}
      className={`group relative glass rounded-3xl p-6 overflow-hidden hover:border-white/[0.14] transition-colors ${
        item.size === "wide" ? "md:col-span-2" : ""
      }`}
      style={{ ["--mx" as string]: "50%", ["--my" as string]: "50%" }}
    >
      {/* spotlight */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background:
            "radial-gradient(320px circle at var(--mx) var(--my), rgba(139,92,246,0.16), rgba(34,211,238,0.05) 45%, transparent 70%)",
        }}
      />
      <div className="relative">
        <div className="flex items-start justify-between gap-4">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-violet/20 to-cyan/10 border border-white/[0.08] flex items-center justify-center text-violet-light group-hover:scale-110 group-hover:text-cyan transition-all duration-300">
            <Icon size={20} />
          </div>
          <span className="font-mono text-[10px] text-zinc-700">0{i + 1}</span>
        </div>
        <h3 className="display mt-5 text-xl sm:text-2xl font-bold text-white leading-tight">{item.title}</h3>
        <p className="mt-3 text-sm text-zinc-400 leading-relaxed">{item.detail}</p>
      </div>
    </motion.div>
  );
}

export default function Highlights() {
  return (
    <section id="highlights" className="relative py-28 md:py-36">
      <div className="absolute inset-0 dot-pattern opacity-[0.35] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
      <div className="relative max-w-7xl mx-auto px-6">
        <SectionHeading
          index="02"
          eyebrow="Highlights"
          title="Things that shipped"
          accent="and stayed shipped."
          description="Not features on a roadmap — work that is in production and used every day."
        />
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {HIGHLIGHTS.map((item, i) => (
            <Tile key={item.id} item={item} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
