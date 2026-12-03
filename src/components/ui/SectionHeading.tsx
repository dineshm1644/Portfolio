"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface SectionHeadingProps {
  index?: string;
  eyebrow: string;
  title: string;
  accent?: string;
  description?: ReactNode;
  align?: "center" | "left";
  className?: string;
}

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06, delayChildren: 0.1 } },
};

const word = {
  hidden: { y: "110%", opacity: 0, rotate: 4 },
  visible: {
    y: 0,
    opacity: 1,
    rotate: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function SectionHeading({
  index,
  eyebrow,
  title,
  accent,
  description,
  align = "center",
  className = "",
}: SectionHeadingProps) {
  const words = title.split(" ");
  const accentWords = accent ? accent.split(" ") : [];
  const isCenter = align === "center";

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={container}
      className={`${isCenter ? "text-center items-center" : "text-left items-start"} flex flex-col mb-14 md:mb-20 ${className}`}
    >
      <motion.div
        variants={{ hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0 } }}
        className="inline-flex items-center gap-3 mb-5"
      >
        {index && (
          <span className="font-mono text-[11px] tracking-[0.3em] text-violet-light/70">
            {index}
          </span>
        )}
        <span className="relative inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[11px] font-medium tracking-[0.22em] uppercase text-zinc-300 glass">
          <span className="w-1.5 h-1.5 rounded-full bg-cyan shadow-[0_0_10px_rgba(34,211,238,0.9)]" />
          {eyebrow}
        </span>
      </motion.div>

      <h2
        className={`display text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.02] text-white ${
          isCenter ? "max-w-4xl" : "max-w-3xl"
        }`}
      >
        {words.map((w, i) => (
          <span key={`w-${i}`} className="inline-block overflow-hidden pb-1 mr-[0.28em] align-bottom">
            <motion.span variants={word} className="inline-block">
              {w}
            </motion.span>
          </span>
        ))}
        {accentWords.map((w, i) => (
          <span key={`a-${i}`} className="inline-block overflow-hidden pb-1 mr-[0.28em] align-bottom">
            <motion.span variants={word} className="inline-block gradient-text">
              {w}
            </motion.span>
          </span>
        ))}
      </h2>

      {description && (
        <motion.p
          variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }}
          className={`mt-5 text-zinc-400 text-base md:text-lg leading-relaxed ${isCenter ? "max-w-2xl" : "max-w-xl"}`}
        >
          {description}
        </motion.p>
      )}
    </motion.div>
  );
}
