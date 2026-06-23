"use client";

import { motion } from "framer-motion";
import { Sparkles, Cloud, Lightbulb } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";

const VISIONS = [
  {
    icon: Sparkles,
    title: "AI Engineering",
    description:
      "Exploring AI/ML integration into enterprise applications — intelligent automation, predictive analytics, and AI-assisted workflows.",
    gradient: "from-blue-500/20 to-indigo-500/20",
  },
  {
    icon: Cloud,
    title: "SaaS Product Building",
    description:
      "Designing and launching SaaS products for niche business verticals — cloud-native, multi-tenant, API-first architecture.",
    gradient: "from-indigo-500/20 to-purple-500/20",
  },
];

export default function FutureVision() {
  return (
    <section className="relative py-24 md:py-32">
      {/* Background */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full bg-purple-500/[0.03] blur-[150px] pointer-events-none" />

      <div className="relative max-w-5xl mx-auto px-6">
        <SectionHeading
          label="Vision"
          title="What's Next"
          description="The roadmap ahead — where passion meets ambition."
        />

        <div className="grid sm:grid-cols-2 gap-5">
          {VISIONS.map((vision, i) => (
            <motion.div
              key={vision.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -4 }}
              className="group relative glass-card rounded-2xl p-6 hover:border-indigo-500/20 transition-all duration-500 overflow-hidden"
            >
              {/* Background gradient on hover */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${vision.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
              />

              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center group-hover:bg-indigo-500/20 transition-colors">
                    <vision.icon size={18} className="text-indigo-400" />
                  </div>
                  <h3 className="text-base font-semibold text-white">{vision.title}</h3>
                </div>
                <p className="text-sm text-zinc-400 leading-relaxed group-hover:text-zinc-300 transition-colors">
                  {vision.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Closing Statement */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-12 text-center"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.03] border border-white/[0.06]">
            <Lightbulb size={14} className="text-yellow-400/70" />
            <span className="text-xs text-zinc-400">
              Always learning, always building, always shipping.
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
