"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { getLenis } from "@/lib/scroll";
import { useMediaQuery } from "@/hooks/useMediaQuery";

const NAME = "DINESH M";
const WORDS = ["SQL Server", ".NET 8", "Next.js", "Expo", "ERP"];

export default function Preloader() {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const [wordIdx, setWordIdx] = useState(0);
  const reduce = useMediaQuery("(prefers-reduced-motion: reduce)");
  const show = loading && !reduce;

  useEffect(() => {
    if (reduce) return;

    document.documentElement.style.overflow = "hidden";
    getLenis()?.stop();

    const start = performance.now();
    const total = 2100;
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min((now - start) / total, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setProgress(Math.round(eased * 100));
      setWordIdx(Math.min(WORDS.length - 1, Math.floor(p * WORDS.length)));
      if (p < 1) raf = requestAnimationFrame(tick);
      else setTimeout(() => setLoading(false), 350);
    };
    raf = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(raf);
  }, [reduce]);

  useEffect(() => {
    if (!show) {
      document.documentElement.style.overflow = "";
      getLenis()?.start();
    }
  }, [show]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="preloader"
          className="fixed inset-0 z-[100] bg-[#07070f] overflow-hidden"
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="absolute inset-0 grid-pattern opacity-60" />
          <div className="absolute inset-0 noise" />

          {/* glow */}
          <motion.div
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] max-w-[700px] max-h-[700px] rounded-full blur-[140px]"
            style={{ background: "radial-gradient(circle, rgba(139,92,246,0.35), rgba(34,211,238,0.12) 50%, transparent 70%)" }}
            animate={{ scale: [0.9, 1.1, 0.95], opacity: [0.6, 1, 0.8] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
          />

          {/* Name */}
          <div className="absolute inset-0 flex flex-col items-center justify-center px-6">
            <div className="flex overflow-hidden">
              {NAME.split("").map((ch, i) => (
                <motion.span
                  key={i}
                  initial={{ y: "110%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: "-110%", opacity: 0 }}
                  transition={{ delay: 0.15 + i * 0.05, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  className={`display text-5xl sm:text-7xl md:text-8xl font-extrabold tracking-tight ${
                    ch === " " ? "w-5 sm:w-8" : ""
                  } ${i >= 7 ? "gradient-text" : "text-white"}`}
                >
                  {ch === " " ? " " : ch}
                </motion.span>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="mt-6 h-6 flex items-center gap-3 font-mono text-xs sm:text-sm text-zinc-500"
            >
              <span>building with</span>
              <AnimatePresence mode="wait">
                <motion.span
                  key={WORDS[wordIdx]}
                  initial={{ y: 10, opacity: 0, filter: "blur(4px)" }}
                  animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
                  exit={{ y: -10, opacity: 0, filter: "blur(4px)" }}
                  transition={{ duration: 0.25 }}
                  className="text-cyan"
                >
                  {WORDS[wordIdx]}
                </motion.span>
              </AnimatePresence>
            </motion.div>
          </div>

          {/* Progress line */}
          <div className="absolute left-0 right-0 bottom-0 h-[2px] bg-white/[0.05]">
            <motion.div
              className="h-full origin-left"
              style={{
                scaleX: progress / 100,
                background: "linear-gradient(90deg, #8b5cf6, #22d3ee, #fbbf24)",
              }}
            />
          </div>

          {/* Big counter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ delay: 0.3 }}
            className="absolute bottom-6 right-6 sm:bottom-10 sm:right-12 display font-extrabold text-6xl sm:text-8xl text-white/[0.08] tabular-nums leading-none select-none"
          >
            {progress.toString().padStart(3, "0")}
          </motion.div>

          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="absolute bottom-8 left-6 sm:left-12 font-mono text-[10px] sm:text-xs tracking-[0.3em] uppercase text-zinc-600"
          >
            Full Stack Developer · Tiruppur
          </motion.span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
