"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import { Menu, X, Download, ArrowUpRight } from "lucide-react";
import { NAV_LINKS, PROFILE } from "@/lib/constants";
import { scrollToTarget } from "@/lib/scroll";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("");
  const { scrollY, scrollYProgress } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 40);
    setHidden(y > prev && y > 240 && !open);
  });

  // Active section tracking
  useEffect(() => {
    const ids = NAV_LINKS.map((l) => l.href.slice(1));
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(`#${visible.target.id}`);
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: [0, 0.2, 0.5] }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  const go = (href: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setOpen(false);
    scrollToTarget(href);
  };

  return (
    <>
      {/* Scroll progress */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[2px] z-[70] origin-left"
        style={{
          scaleX: scrollYProgress,
          background: "linear-gradient(90deg, #8b5cf6, #22d3ee, #fbbf24)",
        }}
      />

      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: hidden ? -110 : 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-4 left-0 right-0 z-[60] px-4"
      >
        <nav
          className={`mx-auto flex items-center justify-between gap-4 rounded-2xl px-3 sm:px-4 h-14 transition-all duration-500 ${
            scrolled || open
              ? "max-w-5xl glass-strong shadow-[0_10px_40px_-10px_rgba(0,0,0,0.6)]"
              : "max-w-7xl bg-transparent border border-transparent"
          }`}
        >
          {/* Logo */}
          <a href="#" onClick={go("#top")} className="group flex items-center gap-2.5 pl-1">
            <span className="relative w-9 h-9 rounded-xl overflow-hidden">
              <span className="absolute inset-0 bg-gradient-to-br from-violet via-violet-light to-cyan" />
              <span className="absolute inset-[1.5px] rounded-[10px] bg-[#0a0a16] flex items-center justify-center display font-extrabold text-sm text-white">
                DM
              </span>
            </span>
            <span className="hidden sm:block display font-bold text-white text-sm tracking-wide">
              Dinesh<span className="gradient-text">.dev</span>
            </span>
          </a>

          {/* Desktop links */}
          <ul className="hidden lg:flex items-center gap-0.5">
            {NAV_LINKS.map((link) => {
              const isActive = active === link.href;
              return (
                <li key={link.href} className="relative">
                  <a
                    href={link.href}
                    onClick={go(link.href)}
                    className={`relative z-10 block px-3.5 py-2 text-[13px] rounded-xl transition-colors ${
                      isActive ? "text-white" : "text-zinc-400 hover:text-white"
                    }`}
                  >
                    {link.label}
                  </a>
                  {isActive && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-0 rounded-xl bg-white/[0.07] border border-white/[0.08]"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                </li>
              );
            })}
          </ul>

          {/* Right */}
          <div className="flex items-center gap-2">
            <a
              href={PROFILE.resumeUrl}
              download
              className="hidden md:inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-[13px] text-zinc-300 glass hover:text-white hover:border-violet/40 transition-all"
            >
              <Download size={14} />
              Resume
            </a>
            <a
              href="#contact"
              onClick={go("#contact")}
              className="btn-sweep hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-[13px] font-medium text-white bg-gradient-to-r from-violet to-[#6d28d9] shadow-[0_8px_30px_-8px_rgba(139,92,246,0.8)] hover:shadow-[0_8px_30px_-4px_rgba(139,92,246,0.9)] transition-shadow"
            >
              Hire me
              <ArrowUpRight size={14} />
            </a>
            <button
              onClick={() => setOpen((v) => !v)}
              aria-label="Toggle menu"
              className="lg:hidden w-10 h-10 rounded-xl glass flex items-center justify-center text-zinc-300 hover:text-white"
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[55] bg-[#07070f]/95 backdrop-blur-2xl lg:hidden"
          >
            <div className="absolute inset-0 grid-pattern opacity-50" />
            <div className="relative h-full flex flex-col justify-center px-8">
              {NAV_LINKS.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={go(link.href)}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ delay: 0.05 + i * 0.05, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="group flex items-baseline gap-4 py-3 border-b border-white/[0.05]"
                >
                  <span className="font-mono text-xs text-violet-light/60">0{i + 1}</span>
                  <span className="display text-3xl font-bold text-zinc-200 group-hover:gradient-text transition-colors">
                    {link.label}
                  </span>
                </motion.a>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45 }}
                className="mt-8 flex gap-3"
              >
                <a
                  href={PROFILE.resumeUrl}
                  download
                  className="flex-1 inline-flex items-center justify-center gap-2 py-3 rounded-xl glass text-sm text-zinc-200"
                >
                  <Download size={16} /> Resume
                </a>
                <a
                  href="#contact"
                  onClick={go("#contact")}
                  className="flex-1 inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-violet to-[#6d28d9] text-sm font-medium text-white"
                >
                  Hire me <ArrowUpRight size={16} />
                </a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
