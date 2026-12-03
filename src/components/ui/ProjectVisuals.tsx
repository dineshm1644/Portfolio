"use client";

import { motion } from "framer-motion";
import { MapPin, Fingerprint, Bell, RefreshCcw, CircleCheck, Factory, Boxes, Workflow, Receipt, ShoppingCart, BookOpen, Building2 } from "lucide-react";
import type { ProjectVisual } from "@/lib/constants";

const ease = [0.22, 1, 0.36, 1] as const;

/* ---------------- Garments: multi-company modules ---------------- */
function Garments({ accent }: { accent: string }) {
  const companies = ["Unit A", "Unit B", "Unit C"];
  const modules = [
    { label: "Production", Icon: Factory },
    { label: "Inventory", Icon: Boxes },
    { label: "Job Work", Icon: Workflow },
    { label: "Sales", Icon: Receipt },
    { label: "Purchase", Icon: ShoppingCart },
    { label: "Accounts", Icon: BookOpen },
  ];
  const idle = "rgba(255,255,255,0.08)";
  const cycle = 7.5;

  return (
    <div className="relative w-full h-full p-6 flex flex-col justify-center gap-4">
      {/* company switcher */}
      <div className="flex items-center gap-2 flex-wrap">
        <span className="inline-flex items-center gap-1.5 text-[9px] font-mono uppercase tracking-wider text-zinc-600 mr-1">
          <Building2 size={11} /> Company
        </span>
        {companies.map((c, i) => (
          <motion.span
            key={c}
            animate={{
              borderColor: [idle, accent, idle],
              color: ["#a1a1aa", "#ffffff", "#a1a1aa"],
              backgroundColor: ["rgba(255,255,255,0.03)", `${accent}26`, "rgba(255,255,255,0.03)"],
            }}
            transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", times: [Math.max(0, i / 3 - 0.02), i / 3 + 0.05, Math.min(1, i / 3 + 0.3)] }}
            className="px-2.5 py-1 rounded-lg border text-[10px] font-mono"
          >
            {c}
          </motion.span>
        ))}
      </div>

      {/* modules */}
      <div className="grid grid-cols-3 gap-2">
        {modules.map(({ label, Icon }, i) => (
          <motion.div
            key={label}
            animate={{
              borderColor: [idle, accent, idle],
              backgroundColor: ["rgba(255,255,255,0.03)", `${accent}1f`, "rgba(255,255,255,0.03)"],
            }}
            transition={{ duration: cycle, repeat: Infinity, ease: "easeInOut", times: [Math.max(0, i / 6 - 0.04), i / 6 + 0.03, Math.min(1, i / 6 + 0.16)] }}
            className="rounded-xl border p-3 flex flex-col gap-2 bg-[#0b0b18]"
          >
            <Icon size={14} className="text-zinc-300" />
            <span className="text-[10px] text-zinc-300">{label}</span>
            <span className="h-1 rounded-full bg-white/[0.08] w-3/4" />
          </motion.div>
        ))}
      </div>

      {/* platform services */}
      <div className="flex flex-wrap gap-1.5">
        {["GST e-invoice", "e-way bill", "TallyPrime", "QuestPDF", "Excel import"].map((t, i) => (
          <motion.span
            key={t}
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 + i * 0.08 }}
            className="px-2 py-1 rounded-md bg-white/[0.03] border border-white/[0.06] text-[9px] font-mono text-zinc-400"
          >
            {t}
          </motion.span>
        ))}
      </div>
    </div>
  );
}

/* ---------------- Mobile: phone with GPS check-in ---------------- */
function Mobile({ accent }: { accent: string }) {
  return (
    <div className="relative w-full h-full flex items-center justify-center p-4">
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="relative w-[170px] h-[330px] rounded-[30px] bg-[#0b0b18] border-[5px] border-[#1a1a2e] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.9)] overflow-hidden"
      >
        <div className="absolute top-2 left-1/2 -translate-x-1/2 w-14 h-4 rounded-full bg-black" />
        {/* map */}
        <div className="absolute inset-0 dot-pattern opacity-60" />
        <svg className="absolute inset-0 w-full h-full opacity-50">
          <path d="M10 60 Q 80 90 60 160 T 120 260" stroke="rgba(255,255,255,0.12)" strokeWidth="10" fill="none" />
          <path d="M-10 200 Q 60 180 160 210" stroke="rgba(255,255,255,0.1)" strokeWidth="8" fill="none" />
          <motion.path
            d="M10 60 Q 80 90 60 160 T 120 260"
            stroke={accent}
            strokeWidth="2"
            fill="none"
            strokeDasharray="4 6"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 2, ease }}
          />
        </svg>
        {/* pin */}
        <div className="absolute left-[64px] top-[150px]">
          <span className="absolute -inset-3 rounded-full ping-ring" style={{ border: `1px solid ${accent}` }} />
          <span className="absolute -inset-6 rounded-full ping-ring" style={{ border: `1px solid ${accent}`, animationDelay: "0.7s" }} />
          <div className="relative w-7 h-7 rounded-full flex items-center justify-center" style={{ background: accent, boxShadow: `0 0 20px ${accent}` }}>
            <MapPin size={13} className="text-[#07070f]" />
          </div>
        </div>
        {/* check-in card */}
        <motion.div
          initial={{ y: 60, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.7, ease }}
          className="absolute left-2 right-2 bottom-14 rounded-2xl bg-[#11111f]/95 border border-white/[0.08] p-3"
        >
          <div className="flex items-center justify-between">
            <span className="text-[9px] font-mono text-zinc-500">VISIT · 09:42</span>
            <CircleCheck size={12} className="text-emerald-400" />
          </div>
          <p className="text-[11px] text-white mt-1">Checked in · Sri Textiles</p>
          <div className="mt-2 h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
            <motion.div initial={{ width: 0 }} whileInView={{ width: "72%" }} viewport={{ once: true }} transition={{ delay: 1, duration: 1.2 }} className="h-full rounded-full" style={{ background: accent }} />
          </div>
          <p className="text-[9px] text-zinc-500 mt-1">Day plan 8 / 11 · collections synced</p>
        </motion.div>
        {/* tab bar */}
        <div className="absolute left-0 right-0 bottom-0 h-11 bg-[#0d0d1b] border-t border-white/[0.06] flex items-center justify-around px-2">
          <MapPin size={14} style={{ color: accent }} />
          <Bell size={14} className="text-zinc-600" />
          <motion.div animate={{ rotate: 360 }} transition={{ duration: 3, repeat: Infinity, ease: "linear" }}>
            <RefreshCcw size={14} className="text-zinc-600" />
          </motion.div>
          <motion.div animate={{ opacity: [0.4, 1, 0.4] }} transition={{ duration: 2, repeat: Infinity }}>
            <Fingerprint size={14} className="text-zinc-400" />
          </motion.div>
        </div>
      </motion.div>
      {/* floating tags */}
      <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 4, repeat: Infinity, delay: 0.5 }} className="absolute right-4 top-10 glass-strong rounded-xl px-2.5 py-1.5 text-[10px] text-zinc-200">
        Offline queue · 3 pending
      </motion.div>
      <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 4.5, repeat: Infinity, delay: 1 }} className="absolute left-4 bottom-12 glass-strong rounded-xl px-2.5 py-1.5 text-[10px] text-zinc-200">
        Push · overdue invoice → task
      </motion.div>
    </div>
  );
}

/* ---------------- Fine ERP web: dashboard ---------------- */
function FineWeb({ accent }: { accent: string }) {
  const bars = [78, 54, 36, 22];
  return (
    <div className="relative w-full h-full p-5 flex flex-col">
      <div className="flex-1 rounded-2xl bg-[#0b0b18] border border-white/[0.07] overflow-hidden flex">
        <div className="w-12 border-r border-white/[0.06] py-3 flex flex-col items-center gap-3">
          {[0, 1, 2, 3, 4].map((i) => (
            <span key={i} className={`w-5 h-5 rounded-md ${i === 1 ? "" : "bg-white/[0.06]"}`} style={i === 1 ? { background: accent } : undefined} />
          ))}
        </div>
        <div className="flex-1 p-3 flex flex-col gap-3 min-w-0">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono text-zinc-400">Receivables ageing</span>
            <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-300">Multi-company</span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {["GSTR-1", "GSTR-3B", "P&L"].map((k, i) => (
              <motion.div key={k} initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 + i * 0.1 }} className="rounded-lg bg-white/[0.03] border border-white/[0.06] p-2">
                <p className="text-[8px] font-mono text-zinc-600">{k}</p>
                <div className="mt-1 h-1 rounded bg-white/[0.08] w-3/4" />
              </motion.div>
            ))}
          </div>
          <div className="flex-1 flex items-end gap-2 px-1 pb-1 min-h-[70px]">
            {bars.map((h, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1">
                <motion.div
                  initial={{ height: 0 }}
                  whileInView={{ height: `${h}%` }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 + i * 0.12, duration: 1, ease }}
                  className="w-full rounded-t-md"
                  style={{ background: `linear-gradient(180deg, ${accent}, ${accent}33)` }}
                />
                <span className="text-[7px] font-mono text-zinc-600">{["0-30", "31-60", "61-90", "90+"][i]}</span>
              </div>
            ))}
          </div>
          <div className="space-y-1.5">
            {[0, 1, 2].map((i) => (
              <div key={i} className="flex gap-2 items-center">
                <span className="h-1.5 rounded bg-white/[0.08]" style={{ width: `${40 + i * 12}%` }} />
                <span className="ml-auto h-1.5 w-8 rounded bg-white/[0.06]" />
              </div>
            ))}
          </div>
        </div>
      </div>
      <motion.div
        initial={{ opacity: 0, x: 40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 1.2, duration: 0.6, ease }}
        className="absolute right-8 top-8 glass-strong rounded-xl px-3 py-2 flex items-center gap-2 shadow-lg"
      >
        <CircleCheck size={13} className="text-emerald-400" />
        <span className="text-[10px] text-zinc-200">IRN generated · e-way bill queued</span>
      </motion.div>
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 4, repeat: Infinity }}
        className="absolute left-8 bottom-8 glass-strong rounded-xl px-3 py-2 text-[10px] text-zinc-200"
      >
        TallyPrime XML · exported
      </motion.div>
    </div>
  );
}

/* ---------------- Woven: desktop → web wipe ---------------- */
function Woven({ accent }: { accent: string }) {
  const fields = ["Party", "Item", "Qty", "Rate"];
  return (
    <div className="relative w-full h-full p-6 flex items-center justify-center">
      <div className="relative w-full max-w-[360px] aspect-[16/10] rounded-xl overflow-hidden border border-white/[0.08]">
        {/* desktop layer */}
        <div className="absolute inset-0 bg-[#d9d9de]">
          <div className="h-6 bg-gradient-to-b from-[#3b5fa8] to-[#2a4a8f] flex items-center px-2 gap-1.5">
            <span className="text-[9px] text-white font-semibold">Woven ERP - Sales Entry</span>
            <span className="ml-auto w-3 h-3 bg-[#c74b3b] text-[7px] text-white flex items-center justify-center">x</span>
          </div>
          <div className="p-3 grid grid-cols-2 gap-2">
            {fields.map((f) => (
              <div key={f} className="flex items-center gap-1.5">
                <span className="text-[8px] text-[#222] w-8">{f}</span>
                <span className="flex-1 h-4 bg-white border border-[#7a7a7a] shadow-[inset_1px_1px_0_#999]" />
              </div>
            ))}
            <span className="col-span-2 mt-1 w-14 h-5 bg-[#e8e8e8] border border-[#777] text-[8px] text-[#222] flex items-center justify-center">Save</span>
          </div>
        </div>
        {/* web layer revealed by wipe */}
        <motion.div
          animate={{ clipPath: ["inset(0 0 0 88%)", "inset(0 0 0 12%)", "inset(0 0 0 12%)", "inset(0 0 0 88%)"] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", times: [0, 0.4, 0.65, 1] }}
          className="absolute inset-0 bg-[#0b0b18]"
        >
          <div className="h-6 border-b border-white/[0.06] flex items-center px-2 gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#ff5f57]" /><span className="w-2 h-2 rounded-full bg-[#febc2e]" /><span className="w-2 h-2 rounded-full bg-[#28c840]" />
            <span className="ml-2 h-3 flex-1 rounded bg-white/[0.05] text-[7px] font-mono text-zinc-500 px-1.5 flex items-center">woven.app/sales/new</span>
          </div>
          <div className="p-3 grid grid-cols-2 gap-2">
            {fields.map((f) => (
              <div key={f}>
                <span className="text-[7px] font-mono text-zinc-500">{f}</span>
                <span className="block h-4 rounded-md bg-white/[0.05] border border-white/[0.08]" />
              </div>
            ))}
            <span className="col-span-2 mt-1 w-14 h-5 rounded-md text-[8px] text-white flex items-center justify-center" style={{ background: accent }}>Save</span>
          </div>
        </motion.div>
        {/* wipe handle */}
        <motion.div
          animate={{ left: ["88%", "12%", "12%", "88%"] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", times: [0, 0.4, 0.65, 1] }}
          className="absolute top-0 bottom-0 w-px -translate-x-1/2"
          style={{ background: accent, boxShadow: `0 0 16px ${accent}` }}
        >
          <span className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-5 h-5 rounded-full border-2 bg-[#07070f]" style={{ borderColor: accent }} />
        </motion.div>
      </div>
      <span className="absolute left-6 bottom-5 text-[10px] font-mono text-zinc-500">WinForms</span>
      <span className="absolute right-6 bottom-5 text-[10px] font-mono" style={{ color: accent }}>Next.js</span>
    </div>
  );
}

/* ---------------- Spin Suit: BI & API ---------------- */
function SpinSuit({ accent }: { accent: string }) {
  const r = 40;
  const c = 2 * Math.PI * r;
  return (
    <div className="relative w-full h-full p-6 grid grid-cols-2 gap-4 items-center">
      <div className="relative rounded-2xl bg-[#0b0b18] border border-white/[0.07] p-4 flex flex-col items-center">
        <svg viewBox="0 0 100 100" className="w-28 h-28 -rotate-90">
          <circle cx="50" cy="50" r={r} stroke="rgba(255,255,255,0.06)" strokeWidth="10" fill="none" />
          <motion.circle cx="50" cy="50" r={r} stroke={accent} strokeWidth="10" fill="none" strokeLinecap="round"
            strokeDasharray={c} initial={{ strokeDashoffset: c }} whileInView={{ strokeDashoffset: c * 0.32 }} viewport={{ once: true }} transition={{ duration: 1.6, ease }} />
          <motion.circle cx="50" cy="50" r={r - 14} stroke="#22d3ee" strokeWidth="6" fill="none" strokeLinecap="round"
            strokeDasharray={2 * Math.PI * (r - 14)} initial={{ strokeDashoffset: 2 * Math.PI * (r - 14) }} whileInView={{ strokeDashoffset: 2 * Math.PI * (r - 14) * 0.55 }} viewport={{ once: true }} transition={{ duration: 1.6, delay: 0.3, ease }} />
        </svg>
        <p className="text-[9px] font-mono text-zinc-500 mt-1">Qlik · Stimulsoft · Syncfusion</p>
      </div>
      <div className="space-y-2">
        <svg viewBox="0 0 200 70" className="w-full h-16">
          <motion.path d="M0 60 C 30 50, 50 20, 80 30 S 130 55, 160 25 S 190 10, 200 15" stroke={accent} strokeWidth="2" fill="none"
            initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 2, ease }} />
          <motion.path d="M0 60 C 30 50, 50 20, 80 30 S 130 55, 160 25 S 190 10, 200 15 V 70 H 0 Z" fill={accent} fillOpacity="0.12"
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 1.2 }} />
        </svg>
        {[
          ["GET", "/api/modules"],
          ["POST", "/api/vouchers"],
          ["GET", "/api/reports/stock"],
        ].map(([m, p], i) => (
          <motion.div key={p} initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 + i * 0.15 }} className="flex items-center gap-2 rounded-lg bg-white/[0.03] border border-white/[0.06] px-2 py-1.5">
            <span className={`text-[8px] font-mono font-bold ${m === "GET" ? "text-emerald-400" : "text-amber"}`}>{m}</span>
            <span className="text-[9px] font-mono text-zinc-400 truncate">{p}</span>
            <span className="ml-auto text-[8px] font-mono text-zinc-600">200</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default function ProjectVisualView({ visual, accent }: { visual: ProjectVisual; accent: string }) {
  switch (visual) {
    case "garments":
      return <Garments accent={accent} />;
    case "mobile":
      return <Mobile accent={accent} />;
    case "fineweb":
      return <FineWeb accent={accent} />;
    case "woven":
      return <Woven accent={accent} />;
    case "spinsuit":
    default:
      return <SpinSuit accent={accent} />;
  }
}
