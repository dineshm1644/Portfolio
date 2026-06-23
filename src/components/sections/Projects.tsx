"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Calculator,
  Users,
  Briefcase,
  Smartphone,
  MessageSquare,
  FileSpreadsheet,
  ExternalLink,
  ChevronRight,
  Layers,
  Database,
  Shield,
  GitBranch,
  Zap,
  RefreshCcw,
} from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { ERP_MODULES } from "@/lib/constants";

const ICON_MAP: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  Calculator,
  Users,
  Briefcase,
  Smartphone,
  MessageSquare,
  FileSpreadsheet,
};

const ARCH_HIGHLIGHTS = [
  { icon: Database, label: "Multi-Company Architecture", desc: "CompID-based data isolation" },
  { icon: Shield, label: "JWT Authentication", desc: "Refresh token rotation + RBAC" },
  { icon: GitBranch, label: "Repository Pattern", desc: "Dapper + stored procedures" },
  { icon: Layers, label: "Zustand + Zod", desc: "State management + validation" },
  { icon: Zap, label: "Cross-Module Automation", desc: "Event-driven business logic" },
  { icon: RefreshCcw, label: "Tally Integration", desc: "XML export to TallyPrime" },
];

export default function Projects() {
  const [activeModule, setActiveModule] = useState(0);

  return (
    <section id="projects" className="relative py-24 md:py-32">
      {/* Background glow */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-purple-500/[0.03] blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading
          label="Featured Project"
          title="FineERP"
          description="An integrated, multi-company ERP system designed for Indian businesses with end-to-end GST compliance and cross-module automation."
        />

        {/* Tech Stack Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-2 mb-12"
        >
          {[
            "Next.js",
            "TypeScript",
            "MUI",
            ".NET 8",
            "C#",
            "SQL Server",
            "Dapper",
            "Expo",
            "Windows Forms",
          ].map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 rounded-full bg-indigo-500/8 border border-indigo-500/15 text-xs text-indigo-300/80 font-mono"
            >
              {tech}
            </span>
          ))}
        </motion.div>

        {/* Module Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
          {ERP_MODULES.map((mod, i) => {
            const Icon = ICON_MAP[mod.icon] || Calculator;
            const isActive = activeModule === i;

            return (
              <motion.div
                key={mod.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                onClick={() => setActiveModule(i)}
                className={`group relative cursor-pointer rounded-2xl p-5 border transition-all duration-300 ${
                  isActive
                    ? "bg-indigo-500/8 border-indigo-500/30 shadow-[0_0_30px_rgba(99,102,241,0.1)]"
                    : "bg-white/[0.02] border-white/[0.06] hover:border-white/[0.12]"
                }`}
              >
                <div className="flex items-center gap-3 mb-3">
                  <div
                    className="w-9 h-9 rounded-lg flex items-center justify-center transition-colors"
                    style={{
                      backgroundColor: `${mod.color}15`,
                      borderColor: `${mod.color}30`,
                      borderWidth: 1,
                    }}
                  >
                    <span style={{ color: mod.color }}><Icon size={16} /></span>
                  </div>
                  <h4 className="text-sm font-semibold text-white">{mod.title}</h4>
                  <ChevronRight
                    size={14}
                    className={`ml-auto transition-all ${
                      isActive
                        ? "text-indigo-400 translate-x-0"
                        : "text-zinc-600 -translate-x-1 opacity-0 group-hover:opacity-100 group-hover:translate-x-0"
                    }`}
                  />
                </div>

                <AnimatePresence mode="wait">
                  {isActive && (
                    <motion.ul
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="space-y-1.5 overflow-hidden"
                    >
                      {mod.features.map((feature, fi) => (
                        <motion.li
                          key={fi}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: fi * 0.05 }}
                          className="flex items-start gap-2 text-xs text-zinc-400"
                        >
                          <span className="w-1 h-1 rounded-full bg-indigo-400/50 mt-1.5 shrink-0" />
                          {feature}
                        </motion.li>
                      ))}
                    </motion.ul>
                  )}
                </AnimatePresence>

                {!isActive && (
                  <p className="text-xs text-zinc-600">
                    {mod.features.length} features — Click to expand
                  </p>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Architecture Highlights */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card rounded-2xl p-6 md:p-8"
        >
          <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
            <ExternalLink size={18} className="text-indigo-400" />
            Architecture Highlights
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {ARCH_HIGHLIGHTS.map(({ icon: Icon, label, desc }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                whileHover={{ y: -2 }}
                className="flex items-start gap-3 p-3 rounded-xl bg-white/[0.02] border border-white/[0.04] hover:border-indigo-500/15 transition-all"
              >
                <Icon size={16} className="text-indigo-400/70 mt-0.5 shrink-0" />
                <div>
                  <p className="text-sm text-zinc-300 font-medium">{label}</p>
                  <p className="text-xs text-zinc-600">{desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
