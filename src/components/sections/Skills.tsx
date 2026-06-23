"use client";

import { motion } from "framer-motion";
import { Server, Monitor, Wrench } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import TiltCard from "@/components/ui/TiltCard";
import { SKILLS } from "@/lib/constants";

const ICON_MAP: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  Server,
  Monitor,
  Wrench,
};

export default function Skills() {
  const categories = Object.values(SKILLS);

  return (
    <section id="skills" className="relative py-24 md:py-32">
      {/* Background glows */}
      <div className="absolute top-1/3 left-0 w-[400px] h-[400px] rounded-full bg-indigo-500/[0.03] blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-0 w-[400px] h-[400px] rounded-full bg-purple-500/[0.03] blur-[120px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6">
        <SectionHeading
          label="Skills"
          title="Technical Arsenal"
          description="A curated stack of technologies I use to build enterprise-grade software systems."
        />

        <div className="grid md:grid-cols-3 gap-6">
          {categories.map((category, ci) => {
            const Icon = ICON_MAP[category.icon] || Server;
            return (
              <TiltCard key={category.title} className="rounded-2xl" maxTilt={6}>
                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: ci * 0.15, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className="group glass-card rounded-2xl p-6 h-full hover:border-indigo-500/20 hover:shadow-[0_0_50px_rgba(99,102,241,0.08)] transition-all duration-500"
                >
                  {/* Header */}
                  <div className="flex items-center gap-3 mb-6">
                    <motion.div
                      whileHover={{ rotate: 10, scale: 1.1 }}
                      className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center group-hover:bg-indigo-500/20 transition-all duration-300"
                    >
                      <Icon size={18} className="text-indigo-400" />
                    </motion.div>
                    <h3 className="text-base font-semibold text-white">{category.title}</h3>
                  </div>

                  {/* Skills */}
                  <div className="space-y-4">
                    {category.items.map((skill, si) => (
                      <motion.div
                        key={skill.name}
                        initial={{ opacity: 0, x: -15 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: ci * 0.15 + si * 0.06 }}
                      >
                        <div className="flex items-center justify-between mb-1.5">
                          <span className="text-sm text-zinc-300">{skill.name}</span>
                          <motion.span
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: ci * 0.15 + si * 0.08 + 0.5 }}
                            className="text-xs font-mono text-indigo-400/60"
                          >
                            {skill.level}%
                          </motion.span>
                        </div>
                        <div className="h-1.5 rounded-full bg-white/[0.04] overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            viewport={{ once: true }}
                            transition={{
                              delay: ci * 0.15 + si * 0.08,
                              duration: 1,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                            className="h-full rounded-full relative overflow-hidden"
                            style={{
                              background: "linear-gradient(90deg, #6366f1, #8b5cf6, #a78bfa)",
                            }}
                          >
                            {/* Shimmer on the bar */}
                            <div className="absolute inset-0 animate-shimmer" />
                          </motion.div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </TiltCard>
            );
          })}
        </div>

        {/* Additional Tech Tags */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-12 flex flex-wrap justify-center gap-2"
        >
          {[
            "React Hook Form", "Zod", "JWT", "RBAC", "Repository Pattern",
            "Node.js", "REST APIs", "Windows Forms", "GST Compliance", "Barcode Systems",
          ].map((tag, i) => (
            <motion.span
              key={tag}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 + i * 0.03 }}
              whileHover={{ scale: 1.08, borderColor: "rgba(99, 102, 241, 0.3)", y: -2 }}
              className="px-3 py-1.5 rounded-lg bg-white/[0.02] border border-white/[0.06] text-xs text-zinc-500 hover:text-zinc-300 transition-all cursor-default"
            >
              {tag}
            </motion.span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
