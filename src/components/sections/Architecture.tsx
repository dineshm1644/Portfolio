"use client";

import { motion } from "framer-motion";
import { Monitor, Smartphone, Server, Database, Shield, FileText, MessageSquare, Radio, Receipt, Lock, Boxes, Printer, KeyRound } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { ARCH_NODES } from "@/lib/constants";

const ease = [0.22, 1, 0.36, 1] as const;

/* Geometry in a 1000 x 560 viewBox */
const N = {
  client: { x: 40, y: 40, w: 230, h: 88 },
  mobile: { x: 40, y: 190, w: 230, h: 88 },
  api: { x: 385, y: 115, w: 230, h: 88 },
  db: { x: 730, y: 115, w: 230, h: 88 },
};
const INT_Y = 440;
const INT_W = 170;
const INT_H = 80;
const INT_X = [40, 230, 420, 610, 800];

const PATHS = [
  { id: "p-client", d: `M${N.client.x + N.client.w} ${N.client.y + 44} C 330 84, 330 159, ${N.api.x} 159`, dur: 2.6, color: "#8b5cf6" },
  { id: "p-mobile", d: `M${N.mobile.x + N.mobile.w} ${N.mobile.y + 44} C 330 234, 330 159, ${N.api.x} 159`, dur: 3.1, color: "#22d3ee" },
  { id: "p-db", d: `M${N.api.x + N.api.w} 159 L ${N.db.x} 159`, dur: 1.6, color: "#fbbf24" },
  ...INT_X.map((x, i) => ({
    id: `p-int-${i}`,
    d: `M500 ${N.api.y + N.api.h} C 500 320, ${x + INT_W / 2} 330, ${x + INT_W / 2} ${INT_Y}`,
    dur: 2.4 + i * 0.35,
    color: "#a78bfa",
  })),
];

const INT_ICONS = [Receipt, FileText, MessageSquare, Radio, Printer];

function Node({ x, y, w, h, title, sub, Icon, accent, delay = 0 }: { x: number; y: number; w: number; h: number; title: string; sub: string; Icon: React.ComponentType<{ size?: number; className?: string }>; accent: string; delay?: number }) {
  return (
    <foreignObject x={x} y={y} width={w} height={h}>
      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ delay, duration: 0.6, ease }}
        className="w-full h-full rounded-2xl bg-[#0c0c1c] border flex items-center gap-3 px-4"
        style={{ borderColor: `${accent}55`, boxShadow: `0 0 40px -14px ${accent}` }}
      >
        <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ background: `${accent}1f`, color: accent }}>
          <Icon size={18} />
        </div>
        <div className="min-w-0">
          <p className="text-[13px] font-semibold text-white leading-tight truncate">{title}</p>
          <p className="text-[10px] font-mono text-zinc-500 mt-1 truncate">{sub}</p>
        </div>
      </motion.div>
    </foreignObject>
  );
}

const PRINCIPLES = [
  { Icon: Boxes, title: "Multi-company isolation", text: "Every table and procedure is scoped by company; one deployment serves many businesses safely." },
  { Icon: Database, title: "Procedures own the writes", text: "All reads and writes go through SQL Server stored procedures, versioned in an SSDT project." },
  { Icon: KeyRound, title: "JWT + refresh rotation", text: "Short-lived access tokens, rotating refresh tokens and role-based access on every controller." },
  { Icon: Lock, title: "Integrations that recover", text: "GST, Tally and messaging calls use token caching, retries and failure logs — nothing is silently lost." },
];

export default function Architecture() {
  return (
    <section id="architecture" className="relative py-28 md:py-36 overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-60" />
      <div className="relative max-w-7xl mx-auto px-6">
        <SectionHeading
          index="06"
          eyebrow="Architecture"
          title="How a request"
          accent="travels."
          description="The shape every product I've built shares: thin clients, a .NET 8 API, SQL Server doing the heavy lifting, and integrations on the edge."
        />

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease }}
          className="animated-border rounded-[28px]"
        >
          <div className="relative glass-strong rounded-[28px] p-3 sm:p-6 overflow-hidden">
            <div className="absolute inset-0 noise" />
            <div className="overflow-x-auto">
              <svg viewBox="0 0 1000 560" className="w-full min-w-[760px] h-auto" role="img" aria-label="System architecture diagram">
                <defs>
                  <filter id="glow-packet" x="-100%" y="-100%" width="300%" height="300%">
                    <feGaussianBlur stdDeviation="3" result="b" />
                    <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
                  </filter>
                </defs>

                {/* paths */}
                {PATHS.map((p) => (
                  <g key={p.id}>
                    <path id={p.id} d={p.d} fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="2" />
                    <path d={p.d} fill="none" stroke={p.color} strokeOpacity="0.45" strokeWidth="1.5" className="dash-flow" />
                    {/* packet */}
                    <circle r="5" fill={p.color} filter="url(#glow-packet)">
                      <animateMotion dur={`${p.dur}s`} repeatCount="indefinite" calcMode="spline" keySplines="0.4 0 0.2 1" keyTimes="0;1" keyPoints="0;1">
                        <mpath href={`#${p.id}`} />
                      </animateMotion>
                    </circle>
                    {/* return packet */}
                    <circle r="3" fill="#ffffff" fillOpacity="0.8">
                      <animateMotion dur={`${p.dur * 1.3}s`} begin={`${p.dur / 2}s`} repeatCount="indefinite" keyTimes="0;1" keyPoints="1;0">
                        <mpath href={`#${p.id}`} />
                      </animateMotion>
                    </circle>
                  </g>
                ))}

                {/* nodes */}
                <Node {...N.client} title={ARCH_NODES.client.title} sub={ARCH_NODES.client.sub} Icon={Monitor} accent="#8b5cf6" />
                <Node {...N.mobile} title={ARCH_NODES.mobile.title} sub={ARCH_NODES.mobile.sub} Icon={Smartphone} accent="#22d3ee" delay={0.1} />
                <Node {...N.api} title={ARCH_NODES.api.title} sub={ARCH_NODES.api.sub} Icon={Server} accent="#a78bfa" delay={0.2} />
                <Node {...N.db} title={ARCH_NODES.db.title} sub={ARCH_NODES.db.sub} Icon={Database} accent="#fbbf24" delay={0.3} />

                {/* auth badge on API */}
                <foreignObject x={N.api.x + N.api.w - 70} y={N.api.y - 22} width={110} height={30}>
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#0c0c1c] border border-emerald-500/40 text-[10px] text-emerald-300">
                    <Shield size={10} /> JWT guarded
                  </div>
                </foreignObject>

                {/* integration nodes */}
                {ARCH_NODES.integrations.map((it, i) => (
                  <Node key={it.key} x={INT_X[i]} y={INT_Y} w={INT_W} h={INT_H} title={it.title} sub={it.sub} Icon={INT_ICONS[i]} accent="#a78bfa" delay={0.35 + i * 0.08} />
                ))}

                {/* labels */}
                <text x="500" y="345" textAnchor="middle" fontSize="11" fill="rgba(255,255,255,0.35)" fontFamily="var(--font-geist-mono)">integrations on the edge</text>
                <text x="672" y="146" textAnchor="middle" fontSize="10" fill="rgba(251,191,36,0.8)" fontFamily="var(--font-geist-mono)">Dapper → stored procedures</text>
              </svg>
            </div>
          </div>
        </motion.div>

        {/* principles */}
        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {PRINCIPLES.map(({ Icon, title, text }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: i * 0.08, duration: 0.6, ease }}
              whileHover={{ y: -4 }}
              className="group glass rounded-2xl p-5 hover:border-violet/40 transition-colors"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet/25 to-cyan/10 border border-white/[0.08] flex items-center justify-center text-violet-light group-hover:text-cyan transition-colors">
                <Icon size={18} />
              </div>
              <h4 className="display text-base font-bold text-white mt-4">{title}</h4>
              <p className="text-sm text-zinc-400 mt-2 leading-relaxed">{text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
