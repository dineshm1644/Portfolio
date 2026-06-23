"use client";

import { motion } from "framer-motion";
import {
  Monitor,
  Server,
  Database,
  Shield,
  Bell,
  Smartphone,
  ArrowRight,
} from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { ARCHITECTURE_LAYERS } from "@/lib/constants";

const ICON_MAP: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  Monitor,
  Server,
  Database,
  Shield,
  Bell,
  Smartphone,
};

export default function Architecture() {
  return (
    <section id="architecture" className="relative py-24 md:py-32">
      {/* Background */}
      <div className="absolute inset-0 grid-pattern opacity-30" />
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] rounded-full bg-indigo-500/[0.02] blur-[120px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6">
        <SectionHeading
          label="Architecture"
          title="System Architecture"
          description="A layered, scalable architecture powering enterprise-grade ERP operations."
        />

        {/* Architecture Flow */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {ARCHITECTURE_LAYERS.map((layer, i) => {
            const Icon = ICON_MAP[layer.icon] || Server;
            return (
              <motion.div
                key={layer.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -6 }}
                className="group relative glass-card rounded-2xl p-6 hover:border-indigo-500/20 hover:shadow-[0_0_40px_rgba(99,102,241,0.06)] transition-all duration-500"
              >
                {/* Layer number */}
                <span className="absolute top-4 right-4 text-xs font-mono text-zinc-700">
                  0{i + 1}
                </span>

                {/* Icon */}
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110 duration-300"
                  style={{
                    backgroundColor: `${layer.color}12`,
                    border: `1px solid ${layer.color}25`,
                  }}
                >
                  <span style={{ color: layer.color }}><Icon size={22} /></span>
                </div>

                <h3 className="text-base font-semibold text-white mb-2">{layer.title}</h3>
                <p className="text-xs text-zinc-500 leading-relaxed mb-4">
                  {layer.description}
                </p>

                {/* Tech tags */}
                <div className="flex flex-wrap gap-1.5">
                  {layer.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2 py-0.5 rounded-md text-[10px] font-mono transition-colors"
                      style={{
                        backgroundColor: `${layer.color}08`,
                        border: `1px solid ${layer.color}18`,
                        color: `${layer.color}cc`,
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Hover glow */}
                <div
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{
                    background: `radial-gradient(300px circle at 50% 50%, ${layer.color}06, transparent 70%)`,
                  }}
                />
              </motion.div>
            );
          })}
        </div>

        {/* Flow Diagram */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-12 glass-card rounded-2xl p-6 md:p-8"
        >
          <h3 className="text-sm font-semibold text-white mb-6">Request Flow</h3>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {[
              { label: "Client", icon: Monitor },
              { label: "Next.js SSR", icon: Monitor },
              { label: "API Gateway", icon: Server },
              { label: "Auth Layer", icon: Shield },
              { label: "Business Logic", icon: Server },
              { label: "SQL Server", icon: Database },
            ].map(({ label, icon: FIcon }, i, arr) => (
              <div key={label} className="flex items-center gap-3">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/[0.03] border border-white/[0.06]"
                >
                  <FIcon size={14} className="text-indigo-400" />
                  <span className="text-xs text-zinc-300 whitespace-nowrap">{label}</span>
                </motion.div>
                {i < arr.length - 1 && (
                  <ArrowRight size={14} className="text-indigo-500/30 shrink-0" />
                )}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
