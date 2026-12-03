"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, CalendarDays, UserRound, Activity, Sparkles } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import ProjectVisualView from "@/components/ui/ProjectVisuals";
import { PROJECTS, type Project } from "@/lib/constants";

const ease = [0.22, 1, 0.36, 1] as const;
const PREVIEW = 3;

const isClaude = (tech: string) => tech.startsWith("Claude");

function BlockLabel({ children }: { children: React.ReactNode }) {
  return <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-zinc-500">{children}</p>;
}

function Card({ project }: { project: Project }) {
  const [expanded, setExpanded] = useState(false);
  const rest = project.highlights.slice(PREVIEW);

  return (
    <motion.article
      id={project.id}
      initial={{ opacity: 0, y: 70, rotateX: 7 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, margin: "-90px" }}
      transition={{ duration: 0.85, ease }}
      style={{ transformPerspective: 1400 }}
      className="relative scroll-mt-28 origin-top"
    >
      <div
        className="relative rounded-[28px] overflow-hidden border bg-[#0a0a18]/95 backdrop-blur-xl shadow-[0_40px_120px_-40px_rgba(0,0,0,0.9)]"
        style={{ borderColor: `${project.accent}40` }}
      >
        <div className="absolute inset-0 pointer-events-none" style={{ background: `radial-gradient(800px circle at 0% 0%, ${project.accentSoft}, transparent 55%)` }} />
        <div className="absolute top-0 left-0 right-0 h-px" style={{ background: `linear-gradient(90deg, transparent, ${project.accent}, transparent)` }} />

        <div className="relative grid lg:grid-cols-[1.1fr_0.9fr]">
          {/* ---- content ---- */}
          <div className="p-7 md:p-10 flex flex-col">
            <div className="flex items-center gap-3 flex-wrap">
              <span className="display text-5xl font-extrabold leading-none" style={{ color: `${project.accent}55` }}>{project.index}</span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider border" style={{ color: project.accent, borderColor: `${project.accent}55`, background: `${project.accent}14` }}>
                <Activity size={10} />
                {project.status}
              </span>
              {project.ai && (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider text-white bg-gradient-to-r from-violet/30 to-cyan/20 border border-violet/50">
                  <Sparkles size={10} />
                  Built with Claude Code
                </span>
              )}
            </div>

            <h3 className="display text-3xl md:text-4xl lg:text-5xl font-extrabold text-white mt-4 leading-[1.02]">{project.title}</h3>
            <p className="text-base md:text-lg text-zinc-400 mt-1.5">{project.subtitle}</p>

            <div className="flex flex-wrap gap-x-5 gap-y-1.5 mt-4 text-xs text-zinc-500">
              <span className="inline-flex items-center gap-1.5"><CalendarDays size={12} style={{ color: project.accent }} />{project.period}</span>
              <span className="inline-flex items-center gap-1.5"><UserRound size={12} style={{ color: project.accent }} />{project.role}</span>
            </div>

            {/* overview */}
            <div className="mt-6">
              <BlockLabel>Overview</BlockLabel>
              <p className="mt-2 text-sm md:text-[15px] text-zinc-300 leading-relaxed">{project.summary}</p>
            </div>

            <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-2">
              {project.metrics.map((m) => (
                <div key={m.label} className="rounded-xl bg-white/[0.03] border border-white/[0.06] px-3 py-2.5">
                  <p className={`display font-bold text-white leading-none ${m.value.length > 9 ? "text-sm md:text-[15px]" : "text-base md:text-lg"}`}>{m.value}</p>
                  <p className="text-[10px] uppercase tracking-wider text-zinc-500 mt-1.5 truncate">{m.label}</p>
                </div>
              ))}
            </div>

            {/* technical scope */}
            <div className="mt-6">
              <BlockLabel>Technical scope</BlockLabel>
              <ul className="mt-2.5 space-y-2.5">
                {project.highlights.slice(0, PREVIEW).map((h) => (
                  <li key={h} className="flex gap-3 text-sm text-zinc-400 leading-relaxed">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full shrink-0" style={{ background: project.accent, boxShadow: `0 0 8px ${project.accent}` }} />
                    {h}
                  </li>
                ))}
                <AnimatePresence initial={false}>
                  {expanded &&
                    rest.map((h) => (
                      <motion.li
                        key={h}
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.35, ease }}
                        className="flex gap-3 text-sm text-zinc-400 leading-relaxed overflow-hidden"
                      >
                        <span className="mt-2 w-1.5 h-1.5 rounded-full shrink-0" style={{ background: project.accent }} />
                        {h}
                      </motion.li>
                    ))}
                </AnimatePresence>
              </ul>
              {rest.length > 0 && (
                <button
                  onClick={() => setExpanded((v) => !v)}
                  className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium transition-colors"
                  style={{ color: project.accent }}
                >
                  {expanded ? "Show less" : `Show ${rest.length} more`}
                  <ChevronDown size={14} className={`transition-transform ${expanded ? "rotate-180" : ""}`} />
                </button>
              )}
            </div>

            {/* tech stack */}
            <div className="mt-7">
              <BlockLabel>Tech stack</BlockLabel>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {project.stack.map((t) => (
                  <span
                    key={t}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-mono border transition-colors ${
                      isClaude(t) ? "text-white" : "text-zinc-400 bg-white/[0.03] border-white/[0.07] hover:text-zinc-200"
                    }`}
                    style={isClaude(t) ? { background: `${project.accent}22`, borderColor: `${project.accent}66` } : undefined}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* ---- visual ---- */}
          <div className="relative min-h-[300px] lg:min-h-0 border-t lg:border-t-0 lg:border-l border-white/[0.06] overflow-hidden">
            <div className="absolute inset-0" style={{ background: `radial-gradient(600px circle at 70% 30%, ${project.accentSoft}, transparent 60%)` }} />
            <div className="absolute inset-0 grid-pattern opacity-70" />
            <div className="relative h-full">
              <ProjectVisualView visual={project.visual} accent={project.accent} />
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="relative py-28 md:py-36">
      <div className="absolute inset-x-0 top-0 h-px section-divider" />
      <div className="relative max-w-7xl mx-auto px-6">
        <SectionHeading
          index="04"
          eyebrow="Projects"
          title="Five ERPs,"
          accent="one developer."
          description="Each card is a real system with real users — an overview of what it does and the stack it is built on."
        />

        <div className="space-y-10 md:space-y-14">
          {PROJECTS.map((p) => (
            <Card key={p.id} project={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
