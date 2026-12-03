"use client";

import { motion } from "framer-motion";
import { ArrowUp, Mail, Heart } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/SocialIcons";
import MagneticButton from "@/components/ui/MagneticButton";
import { NAV_LINKS, PROFILE } from "@/lib/constants";
import { scrollToTarget } from "@/lib/scroll";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative border-t border-white/[0.06] overflow-hidden">
      <div className="absolute inset-x-0 -top-40 h-80 bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.14),transparent_60%)] pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-6 pt-14 pb-10">
        <div className="grid md:grid-cols-[1.2fr_1fr_auto] gap-10 items-start">
          <div>
            <a href="#top" onClick={(e) => { e.preventDefault(); scrollToTarget(0); }} className="inline-flex items-center gap-2.5">
              <span className="relative w-9 h-9 rounded-xl overflow-hidden">
                <span className="absolute inset-0 bg-gradient-to-br from-violet via-violet-light to-cyan" />
                <span className="absolute inset-[1.5px] rounded-[10px] bg-[#0a0a16] flex items-center justify-center display font-extrabold text-sm text-white">DM</span>
              </span>
              <span className="display font-bold text-white">Dinesh<span className="gradient-text">.dev</span></span>
            </a>
            <p className="mt-4 text-sm text-zinc-400 max-w-sm leading-relaxed">{PROFILE.tagline}</p>
            <div className="mt-5 flex items-center gap-2">
              {[
                { Icon: GithubIcon, href: PROFILE.github, label: "GitHub" },
                { Icon: LinkedinIcon, href: PROFILE.linkedin, label: "LinkedIn" },
                { Icon: Mail, href: `mailto:${PROFILE.email}`, label: "Email" },
              ].map(({ Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  aria-label={label}
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 rounded-xl glass flex items-center justify-center text-zinc-400 hover:text-white hover:border-violet/40 transition-colors"
                >
                  <Icon size={16} />
                </motion.a>
              ))}
            </div>
          </div>

          <nav className="grid grid-cols-2 gap-x-8 gap-y-2.5">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={(e) => { e.preventDefault(); scrollToTarget(l.href); }}
                className="text-sm text-zinc-400 hover:text-white transition-colors inline-flex items-center gap-2 group"
              >
                <span className="w-1 h-1 rounded-full bg-zinc-700 group-hover:bg-cyan transition-colors" />
                {l.label}
              </a>
            ))}
          </nav>

          <MagneticButton strength={0.3}>
            <button
              type="button"
              onClick={() => scrollToTarget(0)}
              aria-label="Back to top"
              className="group w-14 h-14 rounded-2xl glass-strong flex items-center justify-center text-zinc-300 hover:text-white hover:border-cyan/50 transition-colors"
            >
              <ArrowUp size={20} className="group-hover:-translate-y-1 transition-transform" />
            </button>
          </MagneticButton>
        </div>

        <div className="mt-12 pt-6 border-t border-white/[0.05] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-zinc-500">
          <p>&copy; {year} {PROFILE.name}. All rights reserved.</p>
          <p className="inline-flex items-center gap-1.5">
            Built with <Heart size={11} className="text-rose-400 fill-rose-400" /> using Next.js 16, Tailwind, Framer Motion &amp; Claude Code
          </p>
        </div>
      </div>
    </footer>
  );
}
