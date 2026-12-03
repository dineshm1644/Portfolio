"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { GraduationCap, MapPin, Briefcase, Languages, Sparkles } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import TiltCard from "@/components/ui/TiltCard";
import { TextRevealByWord } from "@/components/ui/TextReveal";
import { EDUCATION, JOURNEY, PROFILE } from "@/lib/constants";

const ease = [0.22, 1, 0.36, 1] as const;

const BADGES = [
  { Icon: GraduationCap, text: `${EDUCATION.degree} · ${EDUCATION.period}`, pos: "-top-4 -right-3 sm:-right-10", delay: 0.2 },
  { Icon: MapPin, text: PROFILE.location, pos: "top-1/2 -left-4 sm:-left-12", delay: 0.4 },
  { Icon: Briefcase, text: `${PROFILE.companyShort} · since ${PROFILE.since}`, pos: "-bottom-5 right-2 sm:-right-6", delay: 0.6 },
];

export default function About() {
  return (
    <section id="about" className="relative py-28 md:py-36 overflow-hidden">
      <div className="absolute top-20 -left-40 w-[500px] h-[500px] rounded-full bg-violet/[0.07] blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 -right-40 w-[420px] h-[420px] rounded-full bg-cyan/[0.05] blur-[140px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6">
        <SectionHeading
          index="01"
          eyebrow="About"
          title="Backend first,"
          accent="full stack now."
          description="A developer who learned the database before the UI — and now owns both, end to end."
        />

        <div className="grid lg:grid-cols-[0.85fr_1.15fr] gap-16 lg:gap-20 items-start">
          {/* Photo */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease }}
            className="relative mx-auto lg:mx-0 w-full max-w-[380px] pt-6"
          >
            <TiltCard className="rounded-[28px]" maxTilt={7}>
              <div className="gradient-ring rounded-[28px] p-[2px]">
                <div className="relative rounded-[26px] overflow-hidden bg-[#0a0a18] aspect-[4/5]">
                  <Image
                    src={PROFILE.photo}
                    alt={PROFILE.name}
                    fill
                    sizes="(max-width: 1024px) 80vw, 380px"
                    className="object-cover"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#07070f] via-transparent to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <p className="display text-2xl font-bold text-white">{PROFILE.name}</p>
                    <p className="text-sm text-zinc-400">{PROFILE.role}</p>
                  </div>
                </div>
              </div>
            </TiltCard>

            {BADGES.map(({ Icon, text, pos, delay }) => (
              <motion.div
                key={text}
                initial={{ opacity: 0, scale: 0.7 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay, type: "spring", stiffness: 240, damping: 16 }}
                className={`absolute ${pos} z-10`}
              >
                <div className="animate-float" style={{ animationDelay: `${delay * 3}s` }}>
                  <div className="glass-strong rounded-xl px-3 py-2 flex items-center gap-2 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.8)]">
                    <Icon size={13} className="text-cyan shrink-0" />
                    <span className="text-[11px] text-zinc-200 whitespace-nowrap">{text}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Story */}
          <div>
            <p className="text-lg sm:text-xl md:text-[1.35rem] leading-relaxed text-zinc-300">
              <TextRevealByWord text="I'm Dinesh, a Full Stack Developer at Finefix Info Tech in Tiruppur. I started on the backend — C#, .NET 8 and SQL Server stored procedures — moved to the frontend while migrating a desktop ERP to the web, and today I own the whole stack: the data model, the API, the Next.js client and the Expo mobile app." />
            </p>
            <p className="mt-5 text-base text-zinc-400 leading-relaxed">
              <TextRevealByWord
                delay={0.3}
                text="Most of what I build is GST-compliant ERP software for Indian businesses, together with everything that comes with it: e-invoicing, TallyPrime export, SMS, WhatsApp and email automation, SignalR live updates and server-rendered PDFs. On Fine ERP and Garments ERP I use Claude Code as an AI pair programmer: it produces first implementations, and I own the architecture, code review, testing and release."
              />
            </p>

            {/* Journey stepper */}
            <div className="relative mt-12">
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 1.4, ease, delay: 0.2 }}
                className="hidden md:block absolute top-[22px] left-6 right-6 h-px origin-left bg-gradient-to-r from-violet via-cyan to-amber"
              />
              <div className="grid md:grid-cols-3 gap-6 md:gap-4">
                {JOURNEY.map((step, i) => (
                  <motion.div
                    key={step.phase}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ delay: 0.3 + i * 0.2, duration: 0.6, ease }}
                    className="group relative"
                  >
                    <div className="relative z-10 w-11 h-11 rounded-full glass-strong flex items-center justify-center display font-bold text-sm text-white mb-4 group-hover:border-violet/50 transition-colors">
                      {step.phase}
                      <span className="absolute inset-0 rounded-full ping-ring border border-violet/40" style={{ animationDelay: `${i * 0.7}s` }} />
                    </div>
                    <p className="font-mono text-[11px] text-cyan/80 tracking-wider">{step.period}</p>
                    <h4 className="display text-xl font-bold text-white mt-1">{step.title}</h4>
                    <p className="text-sm text-zinc-400 mt-2 leading-relaxed">{step.text}</p>
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {step.tags.map((t) => (
                        <span key={t} className="px-2 py-0.5 rounded-md text-[10px] font-mono text-zinc-400 bg-white/[0.03] border border-white/[0.06]">
                          {t}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Strengths + languages */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="mt-12 flex flex-wrap items-center gap-2.5"
            >
              <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-zinc-500 mr-1">
                <Sparkles size={12} className="text-amber" /> Strengths
              </span>
              {PROFILE.strengths.map((s, i) => (
                <motion.span
                  key={s}
                  whileHover={{ y: -2, scale: 1.04 }}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 + i * 0.06 }}
                  className="px-3 py-1.5 rounded-full glass text-xs text-zinc-300 hover:border-amber/40 transition-colors cursor-default"
                >
                  {s}
                </motion.span>
              ))}
              <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-zinc-500 ml-2 mr-1">
                <Languages size={12} className="text-cyan" /> Speaks
              </span>
              {PROFILE.languages.map((l) => (
                <span key={l} className="px-3 py-1.5 rounded-full glass text-xs text-zinc-300">
                  {l}
                </span>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
