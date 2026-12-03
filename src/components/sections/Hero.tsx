"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Download, MapPin } from "lucide-react";
import ParticleField from "@/components/ui/ParticleField";
import AuroraBackground from "@/components/ui/AuroraBackground";
import MagneticButton from "@/components/ui/MagneticButton";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import FullStackTower from "@/components/ui/FullStackTower";
import { GithubIcon, LinkedinIcon } from "@/components/ui/SocialIcons";
import { HERO_ROLES, HERO_STATS, PROFILE } from "@/lib/constants";
import { scrollToTarget } from "@/lib/scroll";

const ease = [0.22, 1, 0.36, 1] as const;

function Letters({ text, className = "", delay = 0 }: { text: string; className?: string; delay?: number }) {
  return (
    <span className={`inline-block whitespace-nowrap ${className}`}>
      {text.split("").map((ch, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: "60%", filter: "blur(10px)", rotate: 6 }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)", rotate: 0 }}
          transition={{ delay: delay + i * 0.045, duration: 0.8, ease }}
          className="inline-block"
        >
          {ch}
        </motion.span>
      ))}
    </span>
  );
}

function RotatingWord() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % HERO_ROLES.length), 2400);
    return () => clearInterval(t);
  }, []);
  return (
    <span className="relative inline-grid align-baseline">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={HERO_ROLES[i]}
          initial={{ y: "80%", opacity: 0, filter: "blur(6px)" }}
          animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
          exit={{ y: "-80%", opacity: 0, filter: "blur(6px)" }}
          transition={{ duration: 0.5, ease }}
          className="col-start-1 row-start-1 whitespace-nowrap gradient-text font-semibold"
        >
          {HERO_ROLES[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const towerY = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const particleOpacity = useTransform(scrollYProgress, [0, 0.5], [0.8, 0]);

  return (
    <section id="top" ref={ref} className="relative min-h-screen flex items-center overflow-hidden noise">
      {/* Backgrounds */}
      <div className="absolute inset-0 animated-gradient" />
      <AuroraBackground intensity={1.1} />
      <div className="absolute inset-0 grid-pattern" />
      <motion.div className="absolute inset-0" style={{ opacity: particleOpacity }}>
        <ParticleField />
      </motion.div>
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#07070f] to-transparent pointer-events-none" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 pt-32 pb-24 lg:pt-28">
        <div className="grid lg:grid-cols-[1fr_1fr] gap-14 lg:gap-6 items-center">
          {/* ------------ Left ------------- */}
          <motion.div style={{ y: contentY, opacity: contentOpacity }} className="text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 16, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ delay: 0.15, duration: 0.8, ease }}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full glass mb-7"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
              </span>
              <span className="text-xs text-zinc-300">
                {PROFILE.role} <span className="text-zinc-600 mx-1">·</span>
                <span className="text-zinc-400">{PROFILE.companyShort}</span>
              </span>
            </motion.div>

            <h1 className="display font-extrabold leading-[0.92] tracking-[-0.03em] text-[clamp(3.2rem,8.5vw,6.75rem)] text-white">
              <Letters text="Dinesh" delay={0.35} />
              <br className="hidden sm:block" />
              <span className="sm:hidden"> </span>
              <Letters text="M" className="gradient-text text-glow" delay={0.7} />
              <motion.span
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 1.05, type: "spring", stiffness: 300, damping: 14 }}
                className="inline-block text-amber ml-1"
              >
                .
              </motion.span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.0, duration: 0.7, ease }}
              className="mt-7 text-xl sm:text-2xl text-zinc-200 leading-snug"
            >
              I build <RotatingWord /> <br className="hidden sm:block" />
              that real businesses run on.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.15, duration: 0.7, ease }}
              className="mt-5 text-sm sm:text-base text-zinc-400 max-w-xl mx-auto lg:mx-0 leading-relaxed"
            >
              {PROFILE.tagline}
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.3, duration: 0.7, ease }}
              className="mt-9 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
            >
              <MagneticButton strength={0.25}>
                <a
                  href="#projects"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToTarget("#projects");
                  }}
                  className="btn-sweep group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-2xl font-medium text-white bg-gradient-to-r from-violet via-[#7c3aed] to-[#6d28d9] shadow-[0_15px_40px_-10px_rgba(139,92,246,0.9)] hover:shadow-[0_20px_50px_-10px_rgba(139,92,246,1)] transition-shadow"
                >
                  See the work
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </a>
              </MagneticButton>

              <MagneticButton strength={0.25}>
                <a
                  href={PROFILE.resumeUrl}
                  download
                  className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-2xl font-medium text-zinc-200 glass hover:border-cyan/40 hover:text-white transition-all"
                >
                  <Download size={16} className="group-hover:-translate-y-0.5 transition-transform" />
                  Download resume
                </a>
              </MagneticButton>

              <div className="flex items-center gap-2 sm:ml-1">
                {[
                  { Icon: GithubIcon, href: PROFILE.github, label: "GitHub" },
                  { Icon: LinkedinIcon, href: PROFILE.linkedin, label: "LinkedIn" },
                ].map(({ Icon, href, label }) => (
                  <motion.a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    whileHover={{ y: -3, scale: 1.06 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-11 h-11 rounded-2xl glass flex items-center justify-center text-zinc-400 hover:text-white hover:border-violet/40 transition-colors"
                  >
                    <Icon size={18} />
                  </motion.a>
                ))}
              </div>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.55, duration: 0.7, ease }}
              className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-4 max-w-2xl mx-auto lg:mx-0"
            >
              {HERO_STATS.map((s, i) => (
                <div key={s.label} className="text-center lg:text-left">
                  <div className="display text-3xl sm:text-4xl font-extrabold text-white leading-none">
                    <AnimatedCounter value={s.value} suffix={s.suffix} delay={1.7 + i * 0.1} duration={1.6} />
                  </div>
                  <p className="mt-2 text-[11px] uppercase tracking-[0.14em] text-zinc-500 leading-snug">
                    {s.label}
                  </p>
                </div>
              ))}
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2 }}
              className="mt-8 inline-flex items-center gap-1.5 text-xs text-zinc-500"
            >
              <MapPin size={12} className="text-cyan" />
              {PROFILE.locationFull}
            </motion.p>
          </motion.div>

          {/* ------------ Right: interactive stack ------------- */}
          <motion.div
            style={{ y: towerY }}
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5, duration: 1, ease }}
            className="relative"
          >
            <FullStackTower />
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2.2 }}
              className="mt-2 text-center font-mono text-[10px] uppercase tracking-[0.3em] text-zinc-600"
            >
              database → api → web → mobile · one developer
            </motion.p>
          </motion.div>
        </div>
      </div>

      {/* Scroll cue */}
      <motion.button
        type="button"
        onClick={() => scrollToTarget("#about")}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.6 }}
        aria-label="Scroll to about"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2 text-zinc-600 hover:text-zinc-300 transition-colors"
      >
        <span className="text-[10px] font-mono uppercase tracking-[0.3em]">scroll</span>
        <span className="w-5 h-8 rounded-full border border-current flex items-start justify-center p-1.5">
          <motion.span
            animate={{ y: [0, 10, 0], opacity: [1, 0.2, 1] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            className="w-1 h-1 rounded-full bg-cyan"
          />
        </span>
      </motion.button>
    </section>
  );
}
