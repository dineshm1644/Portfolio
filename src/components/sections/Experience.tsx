"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { Building2, MapPin, CalendarDays, CircleCheck, Database, Monitor, Layers, Factory } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { EXPERIENCE } from "@/lib/constants";

const ease = [0.22, 1, 0.36, 1] as const;
const PHASE_ICONS = [Database, Monitor, Layers, Factory];

export default function Experience() {
  const trackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ["start 75%", "end 55%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.4 });
  const beamHeight = useTransform(progress, [0, 1], ["0%", "100%"]);

  return (
    <section id="experience" className="relative py-28 md:py-36 overflow-hidden">
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[800px] h-[500px] rounded-full bg-violet/[0.06] blur-[160px] pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-6">
        <SectionHeading
          index="03"
          eyebrow="Experience"
          title="One company,"
          accent="four chapters."
          description="Joined as a backend developer, crossed over to the frontend, then owned Fine ERP end to end and now build Garments ERP full stack."
        />

        {/* Company card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease }}
          className="animated-border rounded-3xl mb-16"
        >
          <div className="relative glass-strong rounded-3xl p-6 md:p-8 flex flex-col md:flex-row md:items-center gap-6 overflow-hidden">
            <div className="absolute -right-10 -top-10 w-56 h-56 rounded-full bg-gradient-to-br from-violet/20 to-cyan/10 blur-3xl" />
            <div className="relative w-16 h-16 rounded-2xl bg-gradient-to-br from-violet to-cyan p-[1.5px] shrink-0">
              <div className="w-full h-full rounded-[14px] bg-[#0b0b18] flex items-center justify-center">
                <Building2 size={26} className="text-white" />
              </div>
            </div>
            <div className="relative flex-1">
              <h3 className="display text-2xl md:text-3xl font-bold text-white">{EXPERIENCE.company}</h3>
              <p className="text-zinc-300 mt-1">{EXPERIENCE.role}</p>
              <div className="flex flex-wrap gap-x-5 gap-y-1.5 mt-3 text-xs text-zinc-500">
                <span className="inline-flex items-center gap-1.5"><CalendarDays size={12} className="text-cyan" />{EXPERIENCE.period}</span>
                <span className="inline-flex items-center gap-1.5"><MapPin size={12} className="text-cyan" />{EXPERIENCE.location}</span>
              </div>
            </div>
            <div className="relative">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-xs text-emerald-300">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                </span>
                Currently here
              </span>
            </div>
          </div>
        </motion.div>

        {/* Timeline */}
        <div ref={trackRef} className="relative">
          {/* track */}
          <div className="absolute left-[22px] md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-px bg-white/[0.06]" />
          {/* beam */}
          <motion.div
            style={{ height: beamHeight }}
            className="absolute left-[22px] md:left-1/2 md:-translate-x-1/2 top-0 w-px bg-gradient-to-b from-violet via-cyan to-amber shadow-[0_0_20px_rgba(139,92,246,0.8)]"
          >
            <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-cyan shadow-[0_0_20px_6px_rgba(34,211,238,0.6)]" />
          </motion.div>

          <div className="space-y-14 md:space-y-20">
            {EXPERIENCE.phases.map((phase, i) => {
              const Icon = PHASE_ICONS[i] ?? Layers;
              const left = i % 2 === 0;
              const isCurrent = i === EXPERIENCE.phases.length - 1;
              return (
                <div key={phase.period} className="relative md:grid md:grid-cols-2 md:gap-16 items-center">
                  {/* node */}
                  <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true, margin: "-120px" }}
                    transition={{ type: "spring", stiffness: 260, damping: 18 }}
                    className="absolute left-[22px] md:left-1/2 -translate-x-1/2 top-6 md:top-1/2 md:-translate-y-1/2 z-10"
                  >
                    <div className={`w-11 h-11 rounded-full glass-strong flex items-center justify-center ${isCurrent ? "border-cyan/60 shadow-[0_0_30px_rgba(34,211,238,0.5)]" : ""}`}>
                      <Icon size={16} className={isCurrent ? "text-cyan" : "text-violet-light"} />
                    </div>
                  </motion.div>

                  {/* spacer for alternate side */}
                  {!left && <div className="hidden md:block" />}

                  <motion.div
                    initial={{ opacity: 0, x: left ? -40 : 40, y: 20 }}
                    whileInView={{ opacity: 1, x: 0, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.7, ease }}
                    className={`ml-16 md:ml-0 ${left ? "md:pr-6 md:text-right" : "md:pl-6"}`}
                  >
                    <div className="group glass rounded-3xl p-6 hover:border-violet/40 hover:shadow-[0_20px_60px_-30px_rgba(139,92,246,0.6)] transition-all duration-500">
                      <div className={`flex items-center gap-3 ${left ? "md:justify-end" : ""}`}>
                        <span className="font-mono text-[11px] tracking-wider text-cyan">{phase.period}</span>
                        <span className="text-[10px] font-mono text-zinc-600">CH.{i + 1}</span>
                      </div>
                      <h4 className="display text-2xl font-bold text-white mt-2">{phase.title}</h4>
                      <p className="text-sm text-violet-light/90 mt-0.5">{phase.product}</p>
                      <p className="text-sm text-zinc-400 mt-3 leading-relaxed">{phase.text}</p>
                      <div className={`flex flex-wrap gap-1.5 mt-4 ${left ? "md:justify-end" : ""}`}>
                        {phase.tags.map((t) => (
                          <span key={t} className="px-2 py-0.5 rounded-md text-[10px] font-mono text-zinc-300 bg-white/[0.04] border border-white/[0.07] group-hover:border-violet/30 transition-colors">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>

                  {left && <div className="hidden md:block" />}
                </div>
              );
            })}
          </div>
        </div>

        {/* Highlights */}
        <motion.ul
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.12 } } }}
          className="mt-20 grid md:grid-cols-3 gap-4"
        >
          {EXPERIENCE.highlights.map((h) => (
            <motion.li
              key={h}
              variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease } } }}
              className="flex gap-3 glass rounded-2xl p-5 hover:border-cyan/30 transition-colors"
            >
              <CircleCheck size={18} className="text-emerald-400 shrink-0 mt-0.5" />
              <p className="text-sm text-zinc-300 leading-relaxed">{h}</p>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
