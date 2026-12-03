"use client";

import { motion } from "framer-motion";
import { Sparkles, UserRound, ShieldCheck, CircleCheck } from "lucide-react";
import { AI_PAIRING } from "@/lib/constants";

const ease = [0.22, 1, 0.36, 1] as const;

export default function AIPairPanel() {
  const { title, intro, usedOn, steps, transcript, guardrails } = AI_PAIRING;

  return (
    <motion.div
      id="ai-workflow"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, ease }}
      className="animated-border rounded-[28px] mt-14 lg:mt-20 scroll-mt-28"
    >
      <div className="relative glass-strong rounded-[28px] overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(760px circle at 0% 0%, rgba(139,92,246,0.16), transparent 55%), radial-gradient(640px circle at 100% 100%, rgba(34,211,238,0.09), transparent 55%)",
          }}
        />

        <div className="relative grid lg:grid-cols-[1fr_0.9fr]">
          {/* ---- left: pitch + pair session ---- */}
          <div className="p-6 md:p-8 lg:p-10 border-b lg:border-b-0 lg:border-r border-white/[0.06]">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-[11px] font-medium uppercase tracking-[0.2em] text-white bg-gradient-to-r from-violet/30 to-cyan/20 border border-violet/50">
                <Sparkles size={12} /> AI-assisted development
              </span>
              {usedOn.map((p) => (
                <span key={p} className="px-2.5 py-1 rounded-full text-[11px] font-mono text-zinc-300 bg-white/[0.04] border border-white/[0.08]">
                  {p}
                </span>
              ))}
            </div>

            <h3 className="display text-2xl md:text-3xl font-bold text-white mt-5 leading-tight">{title}</h3>
            <p className="mt-3 text-sm md:text-base text-zinc-400 leading-relaxed">{intro}</p>

            {/* session window */}
            <div className="mt-7 rounded-2xl overflow-hidden bg-[#0a0a18]/90 border border-white/[0.08]">
              <div className="flex items-center gap-2 px-4 h-9 border-b border-white/[0.06] bg-white/[0.02]">
                <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
                <span className="ml-3 font-mono text-[11px] text-zinc-500 truncate">claude — garments-erp</span>
                <span className="ml-auto font-mono text-[10px] text-violet-light/80">pair-programming session</span>
              </div>
              <div className="p-4 space-y-3.5">
                {transcript.map((m, i) => {
                  const isClaude = m.role === "claude";
                  return (
                    <motion.div
                      key={`${m.role}-${i}`}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3 + i * 0.35, duration: 0.5, ease }}
                      className="flex gap-3"
                    >
                      <span
                        className={`mt-0.5 w-7 h-7 rounded-lg shrink-0 flex items-center justify-center ${
                          isClaude
                            ? "bg-gradient-to-br from-violet to-cyan text-white"
                            : "bg-white/[0.06] text-zinc-300 border border-white/[0.08]"
                        }`}
                      >
                        {isClaude ? <Sparkles size={13} /> : <UserRound size={13} />}
                      </span>
                      <div className="min-w-0">
                        <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-600">
                          {isClaude ? "Claude Code" : "Dinesh"}
                        </p>
                        <p className={`mt-0.5 text-[13px] leading-relaxed ${isClaude ? "text-zinc-300" : "text-zinc-100"}`}>
                          {m.text}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* ---- right: the loop + non-negotiables ---- */}
          <div className="p-6 md:p-8 lg:p-10 flex flex-col">
            <p className="text-[11px] uppercase tracking-[0.2em] text-zinc-500">Workflow</p>
            <ol className="relative mt-5 space-y-6">
              <span className="absolute left-[17px] top-3 bottom-3 w-px bg-gradient-to-b from-violet via-cyan to-amber opacity-50" aria-hidden />
              {steps.map((s, i) => (
                <motion.li
                  key={s.k}
                  initial={{ opacity: 0, x: 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.15 + i * 0.12, duration: 0.5, ease }}
                  className="relative flex gap-4"
                >
                  <span className="relative z-10 w-9 h-9 rounded-full glass-strong flex items-center justify-center display text-xs font-bold text-white shrink-0">
                    {s.k}
                  </span>
                  <div>
                    <h4 className="display text-base font-bold text-white">{s.title}</h4>
                    <p className="text-sm text-zinc-400 mt-1 leading-relaxed">{s.text}</p>
                  </div>
                </motion.li>
              ))}
            </ol>

            <div className="mt-8 pt-6 border-t border-white/[0.06]">
              <p className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-zinc-500">
                <ShieldCheck size={12} className="text-emerald-400" /> Engineering standards
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {guardrails.map((g) => (
                  <span key={g} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full glass text-xs text-zinc-300">
                    <CircleCheck size={12} className="text-emerald-400" /> {g}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
