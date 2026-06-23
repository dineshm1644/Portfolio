"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ChevronRight,
  Database,
  Server,
  Monitor,
  Smartphone,
  Shield,
  Layers,
} from "lucide-react";
import ParticleField from "@/components/ui/ParticleField";
import AuroraBackground from "@/components/ui/AuroraBackground";
import MagneticButton from "@/components/ui/MagneticButton";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import { TextRevealByChar } from "@/components/ui/TextReveal";
import DeveloperScene from "@/components/ui/DeveloperScene";

const TYPING_TEXTS = [
  "Enterprise ERP Engineer",
  "Backend API Architect",
  "Frontend Developer",
  "Full Stack Developer",
];

const FLOATING_ICONS = [
  { Icon: Database, label: "SQL Server", x: "3%", y: "15%", delay: 0 },
  { Icon: Server, label: ".NET 8", x: "93%", y: "10%", delay: 1 },
  { Icon: Monitor, label: "React", x: "2%", y: "72%", delay: 2 },
  { Icon: Smartphone, label: "Expo", x: "95%", y: "68%", delay: 3 },
  { Icon: Shield, label: "JWT Auth", x: "6%", y: "44%", delay: 4 },
  { Icon: Layers, label: "Next.js", x: "92%", y: "40%", delay: 5 },
];

function useTypingEffect(texts: string[], typingSpeed = 80, deletingSpeed = 40, pauseTime = 2000) {
  const [displayText, setDisplayText] = useState("");
  const [textIndex, setTextIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentText = texts[textIndex];
    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          setDisplayText(currentText.slice(0, displayText.length + 1));
          if (displayText.length === currentText.length) {
            setTimeout(() => setIsDeleting(true), pauseTime);
          }
        } else {
          setDisplayText(currentText.slice(0, displayText.length - 1));
          if (displayText.length === 0) {
            setIsDeleting(false);
            setTextIndex((prev) => (prev + 1) % texts.length);
          }
        }
      },
      isDeleting ? deletingSpeed : typingSpeed
    );
    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, textIndex, texts, typingSpeed, deletingSpeed, pauseTime]);

  return displayText;
}

export default function Hero() {
  const typedText = useTypingEffect(TYPING_TEXTS);
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.5], [1, 0.95]);
  const heroY = useTransform(scrollYProgress, [0, 0.5], [0, 100]);
  const particleOpacity = useTransform(scrollYProgress, [0, 0.3], [0.6, 0]);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Backgrounds */}
      <div className="absolute inset-0 animated-gradient" />
      <AuroraBackground />
      <div className="absolute inset-0 grid-pattern opacity-40" />
      <motion.div className="absolute inset-0" style={{ opacity: particleOpacity }}>
        <ParticleField />
      </motion.div>

      {/* Floating Tech Icons */}
      {FLOATING_ICONS.map(({ Icon, label, x, y, delay }) => (
        <motion.div
          key={label}
          className="absolute hidden xl:flex flex-col items-center gap-1 pointer-events-none"
          style={{ left: x, top: y }}
          initial={{ opacity: 0, scale: 0, rotate: -10 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ delay: 1.5 + delay * 0.2, duration: 0.6, type: "spring" }}
        >
          <div className={`animate-float float-delay-${delay + 1}`}>
            <div className="w-12 h-12 rounded-xl bg-white/[0.04] border border-white/[0.08] backdrop-blur-sm flex items-center justify-center animate-pulse-glow">
              <Icon size={20} className="text-indigo-400/60" />
            </div>
            <p className="text-[10px] text-zinc-600 mt-1 text-center font-mono">{label}</p>
          </div>
        </motion.div>
      ))}

      {/* Main Content — Split Layout */}
      <motion.div
        className="relative z-10 w-full max-w-7xl mx-auto px-6 py-20"
        style={{ opacity: heroOpacity, scale: heroScale, y: heroY }}
      >
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-4 items-center">
          {/* Left: Text Content */}
          <div className="text-center lg:text-left order-2 lg:order-1">
            {/* Status Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.04] border border-white/[0.08] backdrop-blur-sm mb-6"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
              </span>
              <span className="text-xs text-zinc-400 font-mono">
                Available for opportunities
              </span>
            </motion.div>

            {/* Name */}
            <motion.h1
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-4"
            >
              <TextRevealByChar text="Dinesh " className="text-white" delay={0.5} />
              <TextRevealByChar text="M" className="gradient-text" delay={0.8} />
            </motion.h1>

            {/* Typing Title */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.0, duration: 0.6 }}
              className="h-10 md:h-12 flex items-center justify-center lg:justify-start mb-5"
            >
              <div className="px-4 py-1.5 rounded-lg bg-white/[0.03] border border-white/[0.06]">
                <span className="text-base md:text-lg font-mono text-indigo-400">
                  {typedText}
                </span>
                <span className="typing-cursor text-indigo-400 ml-0.5 text-base md:text-lg font-light">
                  |
                </span>
              </div>
            </motion.div>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2, duration: 0.6 }}
              className="text-sm md:text-base text-zinc-400 max-w-lg mx-auto lg:mx-0 mb-8 leading-relaxed"
            >
              Building scalable business applications with modern technologies.
              Crafting enterprise-grade ERP systems that power Indian businesses.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.4, duration: 0.6 }}
              className="flex flex-col sm:flex-row items-center lg:items-start justify-center lg:justify-start gap-4"
            >
              <MagneticButton strength={0.2}>
                <a
                  href="#projects"
                  className="group relative flex items-center gap-2 px-7 py-3.5 bg-indigo-600 hover:bg-indigo-500 text-white font-medium rounded-xl transition-all shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 overflow-hidden"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    Explore Projects
                    <ChevronRight
                      size={16}
                      className="group-hover:translate-x-1 transition-transform"
                    />
                  </span>
                  <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
                </a>
              </MagneticButton>

              <MagneticButton strength={0.2}>
                <a
                  href="#contact"
                  className="group flex items-center gap-2 px-7 py-3.5 bg-white/[0.04] border border-white/[0.1] hover:border-indigo-500/30 text-zinc-300 hover:text-white font-medium rounded-xl transition-all backdrop-blur-sm hover:bg-white/[0.06]"
                >
                  Contact Me
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 group-hover:animate-ping" />
                </a>
              </MagneticButton>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.6, duration: 0.6 }}
              className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4"
            >
              {[
                { value: "1+", label: "Years Exp." },
                { value: "6+", label: "ERP Modules" },
                { value: "100+", label: "APIs Built" },
                { value: "200+", label: "Procedures" },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.8 + i * 0.1 }}
                  className="text-center lg:text-left group"
                >
                  <AnimatedCounter
                    target={stat.value}
                    className="block text-xl md:text-2xl font-bold gradient-text"
                    duration={2}
                  />
                  <span className="text-[10px] text-zinc-500 group-hover:text-zinc-400 transition-colors">
                    {stat.label}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Right: Animated Developer Scene */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="order-1 lg:order-2 flex justify-center"
          >
            <DeveloperScene />
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] font-mono text-zinc-600 uppercase tracking-widest">
          Scroll
        </span>
        <div className="w-5 h-8 rounded-full border border-white/[0.1] flex items-start justify-center p-1.5">
          <motion.div
            animate={{ y: [0, 10, 0], opacity: [1, 0.3, 1] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="w-1 h-1 rounded-full bg-indigo-400"
          />
        </div>
      </motion.div>
    </section>
  );
}
