"use client";

import { motion } from "framer-motion";
import {
  Database,
  Code,
  Building2,
  Monitor,
  Layers,
  Smartphone,
  Zap,
  Briefcase,
} from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { EXPERIENCE_TIMELINE } from "@/lib/constants";

const ICON_MAP: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  Database,
  Code,
  Building2,
  Monitor,
  Layers,
  Smartphone,
  Zap,
};

export default function Experience() {
  return (
    <section id="experience" className="relative py-24 md:py-32">
      {/* Subtle background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-indigo-500/[0.03] blur-[120px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6">
        <SectionHeading
          label="Experience"
          title="Professional Journey"
          description="A timeline of growth from backend development to full-stack enterprise engineering."
        />

        {/* Company Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="glass-card rounded-2xl p-6 mb-12 flex flex-col sm:flex-row items-start sm:items-center gap-4"
        >
          <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center shrink-0">
            <Briefcase size={22} className="text-indigo-400" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white">
              Finefix Info Tech Pvt Ltd
            </h3>
            <p className="text-sm text-zinc-400">
              Full Stack Developer &bull; Aug 2024 – Present
            </p>
          </div>
          <div className="sm:ml-auto">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-400">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Current
            </span>
          </div>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-[23px] md:left-1/2 md:-translate-x-px top-0 bottom-0 w-[2px] bg-gradient-to-b from-indigo-500/30 via-purple-500/20 to-transparent" />

          <div className="space-y-8">
            {EXPERIENCE_TIMELINE.map((item, i) => {
              const Icon = ICON_MAP[item.icon] || Code;
              const isLeft = i % 2 === 0;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ delay: i * 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className={`relative flex flex-col md:flex-row items-start gap-4 md:gap-8 ${
                    isLeft ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  {/* Timeline Dot */}
                  <div className="absolute left-[15px] md:left-1/2 md:-translate-x-1/2 w-[18px] h-[18px] rounded-full bg-[#050508] border-2 border-indigo-500/50 z-10 flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-indigo-400" />
                  </div>

                  {/* Content Card */}
                  <div
                    className={`ml-12 md:ml-0 md:w-[calc(50%-2rem)] ${
                      isLeft ? "md:pr-4" : "md:pl-4"
                    }`}
                  >
                    <motion.div
                      whileHover={{ y: -2 }}
                      className="glass-card rounded-xl p-5 hover:border-indigo-500/20 transition-all"
                    >
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-8 h-8 rounded-lg bg-indigo-500/10 flex items-center justify-center">
                          <Icon size={16} className="text-indigo-400" />
                        </div>
                        <span className="text-xs font-mono text-indigo-400/70">
                          {item.period}
                        </span>
                      </div>
                      <h4 className="text-sm font-semibold text-white mb-2">
                        {item.title}
                      </h4>
                      <p className="text-xs text-zinc-500 leading-relaxed mb-3">
                        {item.description}
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {item.tech.map((t) => (
                          <span
                            key={t}
                            className="px-2 py-0.5 rounded-md bg-indigo-500/8 border border-indigo-500/15 text-[10px] text-indigo-300/70"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  </div>

                  {/* Spacer for the other side */}
                  <div className="hidden md:block md:w-[calc(50%-2rem)]" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
