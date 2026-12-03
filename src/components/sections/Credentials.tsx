"use client";

import { motion } from "framer-motion";
import { GraduationCap, Award, Code2, Coffee, Terminal, Globe, Sparkles, BookOpen, type LucideIcon } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import TiltCard from "@/components/ui/TiltCard";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import { ACHIEVEMENT, CERTIFICATIONS, EDUCATION } from "@/lib/constants";

const ICONS: Record<string, LucideIcon> = { Code2, Coffee, Terminal, Globe };
const ease = [0.22, 1, 0.36, 1] as const;

function ScoreRing() {
  const r = 46;
  const c = 2 * Math.PI * r;
  const pct = 85.91;
  return (
    <div className="relative w-32 h-32 shrink-0">
      <svg viewBox="0 0 110 110" className="w-full h-full -rotate-90">
        <circle cx="55" cy="55" r={r} stroke="rgba(255,255,255,0.06)" strokeWidth="8" fill="none" />
        <motion.circle
          cx="55" cy="55" r={r} stroke="url(#score-grad)" strokeWidth="8" fill="none" strokeLinecap="round"
          strokeDasharray={c}
          initial={{ strokeDashoffset: c }}
          whileInView={{ strokeDashoffset: c * (1 - pct / 100) }}
          viewport={{ once: true }}
          transition={{ duration: 1.8, ease, delay: 0.2 }}
        />
        <defs>
          <linearGradient id="score-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#8b5cf6" />
            <stop offset="100%" stopColor="#22d3ee" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="display text-xl font-extrabold text-white leading-none">
          <AnimatedCounter value={pct} decimals={2} suffix="%" duration={1.8} delay={0.2} />
        </span>
        <span className="text-[9px] font-mono uppercase tracking-widest text-zinc-500 mt-1">{EDUCATION.scoreLabel}</span>
      </div>
    </div>
  );
}

export default function Credentials() {
  return (
    <section id="credentials" className="relative py-28 md:py-36 overflow-hidden">
      <div className="absolute -right-40 top-20 w-[520px] h-[520px] rounded-full bg-amber/[0.05] blur-[160px] pointer-events-none" />
      <div className="relative max-w-6xl mx-auto px-6">
        <SectionHeading
          index="07"
          eyebrow="Credentials"
          title="Where it"
          accent="started."
          description="Formal education, early certifications and a conference paper — the groundwork under the production code."
        />

        <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-5">
          {/* Education */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, ease }}
            className="animated-border rounded-3xl"
          >
            <div className="relative glass-strong rounded-3xl p-7 md:p-9 h-full flex flex-col sm:flex-row sm:items-center gap-8 overflow-hidden">
              <div className="absolute -left-10 -bottom-16 w-64 h-64 rounded-full bg-violet/15 blur-3xl" />
              <ScoreRing />
              <div className="relative">
                <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-cyan">
                  <GraduationCap size={13} /> Education
                </span>
                <h3 className="display text-2xl md:text-3xl font-bold text-white mt-3 leading-tight">{EDUCATION.degree}</h3>
                <p className="text-zinc-300 mt-2">{EDUCATION.school}</p>
                <p className="font-mono text-xs text-zinc-500 mt-1">{EDUCATION.period}</p>
              </div>
            </div>
          </motion.div>

          {/* Achievement */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, delay: 0.1, ease }}
            className="group relative glass rounded-3xl p-7 md:p-8 overflow-hidden hover:border-amber/40 transition-colors"
          >
            <div className="absolute -right-8 -top-8 w-40 h-40 rounded-full bg-amber/15 blur-3xl group-hover:bg-amber/25 transition-colors" />
            {[...Array(6)].map((_, i) => (
              <motion.span
                key={i}
                animate={{ opacity: [0, 1, 0], scale: [0.4, 1, 0.4], y: [0, -14, -28] }}
                transition={{ duration: 3 + i * 0.4, repeat: Infinity, delay: i * 0.5 }}
                className="absolute text-amber"
                style={{ right: `${10 + i * 12}%`, top: `${15 + (i % 3) * 18}%` }}
              >
                <Sparkles size={10 + (i % 3) * 3} />
              </motion.span>
            ))}
            <span className="relative inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-amber">
              <Award size={13} /> Achievement
            </span>
            <h3 className="relative display text-2xl font-bold text-white mt-3 leading-tight">
              &ldquo;{ACHIEVEMENT.title}&rdquo;
            </h3>
            <p className="relative text-sm text-zinc-300 mt-3 leading-relaxed">
              {ACHIEVEMENT.kind} presented at the {ACHIEVEMENT.venue}.
            </p>
            <p className="relative inline-flex items-center gap-1.5 text-xs text-zinc-500 mt-3">
              <BookOpen size={12} /> {ACHIEVEMENT.host}
            </p>
          </motion.div>
        </div>

        {/* Certifications */}
        <div className="mt-5 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {CERTIFICATIONS.map((cert, i) => {
            const Icon = ICONS[cert.icon] ?? Award;
            return (
              <TiltCard key={cert.title} className="rounded-2xl" maxTilt={10}>
                <motion.div
                  initial={{ opacity: 0, y: 30, scale: 0.95 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ delay: 0.15 + i * 0.08, duration: 0.6, ease }}
                  className="group glass rounded-2xl p-5 h-full hover:border-violet/40 hover:shadow-[0_20px_50px_-30px_rgba(139,92,246,0.8)] transition-all duration-500"
                >
                  <div className="flex items-start justify-between">
                    <motion.div
                      whileHover={{ rotate: [0, -8, 8, 0], scale: 1.1 }}
                      transition={{ duration: 0.5 }}
                      className="w-11 h-11 rounded-xl bg-gradient-to-br from-violet/25 to-cyan/10 border border-white/[0.08] flex items-center justify-center text-violet-light group-hover:text-cyan transition-colors"
                    >
                      <Icon size={18} />
                    </motion.div>
                    <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-white/[0.04] border border-white/[0.07] text-zinc-400">{cert.year}</span>
                  </div>
                  <h4 className="display text-base font-bold text-white mt-5 leading-tight">{cert.title}</h4>
                  <p className="text-xs text-zinc-500 mt-1.5">{cert.issuer}</p>
                </motion.div>
              </TiltCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
