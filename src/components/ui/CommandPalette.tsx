"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Command, ArrowRight, Download, Mail, User, Briefcase, Layers, Sparkles, Workflow, Award, Send, CornerDownLeft, Bot, type LucideIcon } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/SocialIcons";
import { PROFILE } from "@/lib/constants";
import { scrollToTarget } from "@/lib/scroll";

type Cmd = { label: string; hint: string; icon: LucideIcon | typeof GithubIcon; run: () => void };

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [cursor, setCursor] = useState(0);

  const commands = useMemo<Cmd[]>(
    () => [
      { label: "About", hint: "Who I am", icon: User, run: () => scrollToTarget("#about") },
      { label: "Experience", hint: "Finefix Info Tech", icon: Briefcase, run: () => scrollToTarget("#experience") },
      { label: "Projects", hint: "Five ERPs", icon: Layers, run: () => scrollToTarget("#projects") },
      { label: "Skills", hint: "The stack", icon: Sparkles, run: () => scrollToTarget("#skills") },
      { label: "AI workflow", hint: "How I build with Claude Code", icon: Bot, run: () => scrollToTarget("#ai-workflow") },
      { label: "Architecture", hint: "How a request travels", icon: Workflow, run: () => scrollToTarget("#architecture") },
      { label: "Credentials", hint: "Education & certs", icon: Award, run: () => scrollToTarget("#credentials") },
      { label: "Contact", hint: "Say hello", icon: Send, run: () => scrollToTarget("#contact") },
      { label: "Download resume", hint: "PDF", icon: Download, run: () => { const a = document.createElement("a"); a.href = PROFILE.resumeUrl; a.download = ""; a.click(); } },
      { label: "Email Dinesh", hint: PROFILE.email, icon: Mail, run: () => { window.location.href = `mailto:${PROFILE.email}`; } },
      { label: "GitHub", hint: `@${PROFILE.githubHandle}`, icon: GithubIcon, run: () => window.open(PROFILE.github, "_blank", "noopener") },
      { label: "LinkedIn", hint: PROFILE.linkedinHandle, icon: LinkedinIcon, run: () => window.open(PROFILE.linkedin, "_blank", "noopener") },
    ],
    []
  );

  const filtered = commands.filter((c) => `${c.label} ${c.hint}`.toLowerCase().includes(query.toLowerCase()));

  const close = useCallback(() => {
    setOpen(false);
    setQuery("");
    setCursor(0);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
        setQuery("");
        setCursor(0);
      } else if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [close]);

  const onInputKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") { e.preventDefault(); setCursor((c) => Math.min(c + 1, filtered.length - 1)); }
    if (e.key === "ArrowUp") { e.preventDefault(); setCursor((c) => Math.max(c - 1, 0)); }
    if (e.key === "Enter" && filtered[cursor]) { filtered[cursor].run(); close(); }
  };

  return (
    <>
      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2.8 }}
        onClick={() => setOpen(true)}
        className="fixed bottom-5 right-5 z-50 hidden sm:flex items-center gap-2 px-3 py-2 rounded-xl glass-strong text-xs text-zinc-400 hover:text-white hover:border-violet/40 transition-all shadow-lg"
      >
        <Command size={12} />
        <span>Ctrl / ⌘ + K</span>
      </motion.button>

      <AnimatePresence>
        {open && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[80] bg-black/60 backdrop-blur-sm" onClick={close} />
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: -16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -16 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="fixed top-[18%] left-1/2 -translate-x-1/2 z-[90] w-[92%] max-w-lg"
            >
              <div className="animated-border rounded-2xl">
                <div className="glass-strong rounded-2xl overflow-hidden shadow-2xl">
                  <div className="flex items-center gap-3 px-4 py-3 border-b border-white/[0.06]">
                    <Search size={16} className="text-zinc-500 shrink-0" />
                    <input
                      autoFocus
                      value={query}
                      onChange={(e) => { setQuery(e.target.value); setCursor(0); }}
                      onKeyDown={onInputKey}
                      placeholder="Jump to a section or action…"
                      className="flex-1 bg-transparent text-sm text-zinc-200 placeholder:text-zinc-600 focus:outline-none"
                    />
                    <kbd className="px-2 py-0.5 rounded text-[10px] text-zinc-500 bg-white/[0.04] border border-white/[0.08]">ESC</kbd>
                  </div>
                  <div className="max-h-80 overflow-y-auto p-2">
                    {filtered.length === 0 ? (
                      <p className="text-xs text-zinc-600 text-center py-8">Nothing matches &ldquo;{query}&rdquo;</p>
                    ) : (
                      filtered.map((cmd, i) => (
                        <button
                          key={cmd.label}
                          onMouseEnter={() => setCursor(i)}
                          onClick={() => { cmd.run(); close(); }}
                          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-colors ${i === cursor ? "bg-white/[0.06]" : "hover:bg-white/[0.04]"}`}
                        >
                          <cmd.icon size={16} className={i === cursor ? "text-cyan" : "text-zinc-500"} />
                          <span className="flex-1 min-w-0">
                            <span className={`block text-sm ${i === cursor ? "text-white" : "text-zinc-300"}`}>{cmd.label}</span>
                            <span className="block text-[11px] text-zinc-600 truncate">{cmd.hint}</span>
                          </span>
                          {i === cursor ? <CornerDownLeft size={12} className="text-zinc-500" /> : <ArrowRight size={12} className="text-zinc-700" />}
                        </button>
                      ))
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
