"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Code2, Database, Monitor, Rocket, Sparkles, TrendingUp } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";

const JOURNEY_STEPS = [
  {
    icon: Database,
    title: "Backend Foundation",
    text: "Started my career diving deep into C#, .NET, and MS SQL Server — writing stored procedures, designing APIs, and mastering the repository pattern with Dapper.",
  },
  {
    icon: Monitor,
    title: "Frontend Evolution",
    text: "Expanded into frontend engineering with React, Next.js, and TypeScript. Built complex UI systems with Material UI, Zustand state management, and Zod validation.",
  },
  {
    icon: Code2,
    title: "Full Stack Integration",
    text: "Combined both worlds to build end-to-end features — from database schema design to pixel-perfect UIs, owning the complete feature lifecycle.",
  },
  {
    icon: Rocket,
    title: "Enterprise ERP Engineering",
    text: "Currently building FineERP — a multi-company, GST-compliant ERP system with 6+ modules covering Accounts, CRM, Payroll, Inventory, and Mobile field-force management.",
  },
];

export default function About() {
  return (
    <section id="about" className="relative py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading
          label="About Me"
          title="The Story So Far"
          description="From backend foundations to full-stack enterprise engineering — a journey driven by curiosity and the pursuit of building impactful software."
        />

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left: Story */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-6"
          >
            {/* Profile Photo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="flex justify-center lg:justify-start"
            >
              <div className="relative w-32 h-32 rounded-2xl overflow-hidden border-2 border-indigo-500/30 shadow-[0_0_30px_rgba(99,102,241,0.15)]">
                <Image
                  src="/dineshimg.jpeg"
                  alt="Dinesh M"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </motion.div>

            <div className="glass-card rounded-2xl p-8 space-y-4">
              <p className="text-zinc-300 leading-relaxed">
                I&apos;m <span className="text-white font-semibold">Dinesh M</span>, a
                Full Stack Developer at{" "}
                <span className="text-indigo-400">Finefix Info Tech Pvt Ltd</span>,
                where I build enterprise-grade ERP software for Indian businesses.
              </p>
              <p className="text-zinc-400 leading-relaxed">
                My journey started on the backend — writing C# APIs, designing SQL Server
                databases, and building robust stored procedure architectures. I quickly
                grew into frontend engineering, mastering React and Next.js to deliver
                complete, production-ready features.
              </p>
              <p className="text-zinc-400 leading-relaxed">
                Today, I own end-to-end development of modules spanning financial
                accounting, CRM, payroll, mobile apps, and business automation systems.
                I&apos;m passionate about clean architecture, scalable systems, and
                building software that solves real business problems.
              </p>
            </div>

            {/* Interests */}
            <div className="flex flex-wrap gap-3">
              {[
                { icon: Sparkles, label: "AI & ML" },
                { icon: TrendingUp, label: "Startups" },
                { icon: Code2, label: "Open Source" },
                { icon: Rocket, label: "Product Engineering" },
              ].map(({ icon: Icon, label }, i) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/[0.03] border border-white/[0.06] text-xs text-zinc-400"
                >
                  <Icon size={12} className="text-indigo-400" />
                  {label}
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right: Journey Steps */}
          <div className="space-y-4">
            {JOURNEY_STEPS.map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ x: 4 }}
                className="group flex gap-4 p-4 rounded-xl bg-white/[0.02] border border-white/[0.04] hover:border-indigo-500/20 transition-all cursor-default"
              >
                <div className="shrink-0 w-10 h-10 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center group-hover:bg-indigo-500/20 transition-colors">
                  <step.icon size={18} className="text-indigo-400" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white mb-1">{step.title}</h4>
                  <p className="text-xs text-zinc-500 leading-relaxed">{step.text}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
