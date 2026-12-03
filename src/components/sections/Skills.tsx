"use client";

import { motion } from "framer-motion";
import { Braces, Server, Monitor, Database, FileSpreadsheet, Wrench, Plug, Sparkles, type LucideIcon } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import AIPairPanel from "@/components/ui/AIPairPanel";
import { ORBIT_RINGS, SKILL_GROUPS } from "@/lib/constants";

const ICONS: Record<string, LucideIcon> = { Braces, Server, Monitor, Database, FileSpreadsheet, Wrench, Plug, Sparkles };
const ease = [0.22, 1, 0.36, 1] as const;

const isClaude = (item: string) => item.startsWith("Claude");

function Orbit() {
  const size = 2 * 208 + 64;
  return (
    <div className="relative mx-auto" style={{ width: size, height: size }}>
      {/* centre */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
        <div className="relative">
          <div className="absolute -inset-8 rounded-full bg-violet/30 blur-2xl animate-pulse-glow" />
          <div className="relative w-24 h-24 rounded-full bg-gradient-to-br from-violet via-[#7c3aed] to-cyan p-[2px]">
            <div className="w-full h-full rounded-full bg-[#0a0a18] flex flex-col items-center justify-center">
              <span className="display text-xl font-extrabold text-white leading-none">DM</span>
              <span className="text-[8px] font-mono text-zinc-500 mt-1 tracking-widest">FULL STACK</span>
            </div>
          </div>
        </div>
      </div>

      {ORBIT_RINGS.map((ring, ri) => {
        const d = ring.radius * 2;
        const reverse = ri % 2 === 1;
        return (
          <div
            key={ring.radius}
            className="absolute left-1/2 top-1/2 rounded-full border border-dashed border-white/[0.08]"
            style={{
              width: d,
              height: d,
              marginLeft: -ring.radius,
              marginTop: -ring.radius,
              animation: `${reverse ? "orbit-reverse" : "orbit"} ${ring.duration}s linear infinite`,
            }}
          >
            {ring.items.map((item, i) => {
              const angle = (i / ring.items.length) * 360;
              return (
                <div
                  key={item}
                  className="absolute left-1/2 top-1/2"
                  style={{ transform: `rotate(${angle}deg) translateX(${ring.radius}px) rotate(${-angle}deg)` }}
                >
                  <div
                    className="-translate-x-1/2 -translate-y-1/2"
                    style={{ animation: `${reverse ? "orbit" : "orbit-reverse"} ${ring.duration}s linear infinite` }}
                  >
                    <span
                      className={`block px-2.5 py-1 rounded-full glass-strong text-[10px] font-mono whitespace-nowrap transition-colors ${
                        isClaude(item) ? "text-white border-violet/60" : "text-zinc-200 hover:border-cyan/60 hover:text-white"
                      }`}
                    >
                      {item}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        );
      })}
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="relative py-28 md:py-36 overflow-hidden">
      <div className="absolute -left-40 top-1/3 w-[500px] h-[500px] rounded-full bg-cyan/[0.05] blur-[150px] pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-6">
        <SectionHeading
          index="05"
          eyebrow="Skills"
          title="The stack I"
          accent="actually ship with."
          description="Everything below has been used on a production ERP — no résumé padding."
        />

        <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-12 lg:gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 1, ease }}
            className="hidden lg:flex justify-center"
          >
            <div className="scale-[0.85] xl:scale-100 origin-center">
              <Orbit />
            </div>
          </motion.div>

          <div className="space-y-3">
            {SKILL_GROUPS.map((group, gi) => {
              const Icon = ICONS[group.icon] ?? Braces;
              const isAI = group.id === "ai";
              return (
                <motion.div
                  key={group.id}
                  initial={{ opacity: 0, x: 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ delay: gi * 0.07, duration: 0.6, ease }}
                  className={`group glass rounded-2xl p-4 sm:p-5 transition-all duration-400 ${
                    isAI
                      ? "border-violet/35 bg-gradient-to-r from-violet/[0.08] to-cyan/[0.03] hover:border-violet/60"
                      : "hover:border-violet/40 hover:bg-white/[0.045]"
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-5">
                    <div className="flex items-center gap-3 sm:w-44 shrink-0">
                      <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet/25 to-cyan/10 border border-white/[0.08] flex items-center justify-center text-violet-light group-hover:text-cyan group-hover:rotate-6 transition-all">
                        <Icon size={16} />
                      </div>
                      <h3 className="display text-base font-bold text-white leading-tight">{group.title}</h3>
                    </div>
                    <div className="flex flex-wrap gap-1.5 flex-1">
                      {group.items.map((item, i) => (
                        <motion.span
                          key={item}
                          initial={{ opacity: 0, scale: 0.7 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true }}
                          transition={{ delay: gi * 0.07 + i * 0.03, type: "spring", stiffness: 300, damping: 18 }}
                          whileHover={{ y: -3, scale: 1.06 }}
                          className={`px-2.5 py-1 rounded-lg text-xs border cursor-default transition-colors ${
                            isClaude(item)
                              ? "text-white bg-gradient-to-r from-violet/30 to-cyan/20 border-violet/50"
                              : "text-zinc-300 bg-white/[0.03] border-white/[0.07] hover:border-cyan/50 hover:text-white"
                          }`}
                        >
                          {item}
                        </motion.span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* How Claude fits into the workflow */}
        <AIPairPanel />
      </div>
    </section>
  );
}
