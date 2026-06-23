"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  User,
  Briefcase,
  Code2,
  Layers,
  Award,
  Mail,
  Rocket,
  ArrowRight,
  Command,
} from "lucide-react";

const COMMANDS = [
  { label: "About Me", href: "#about", icon: User },
  { label: "Experience", href: "#experience", icon: Briefcase },
  { label: "Skills", href: "#skills", icon: Code2 },
  { label: "Projects", href: "#projects", icon: Layers },
  { label: "Architecture", href: "#architecture", icon: Layers },
  { label: "Certifications", href: "#certifications", icon: Award },
  { label: "Contact", href: "#contact", icon: Mail },
  { label: "Download Resume", href: "#contact", icon: Rocket },
];

export default function CommandPalette() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");

  const filtered = COMMANDS.filter((cmd) =>
    cmd.label.toLowerCase().includes(query.toLowerCase())
  );

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setIsOpen((prev) => !prev);
        setQuery("");
      }
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    },
    []
  );

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  const navigate = (href: string) => {
    setIsOpen(false);
    setQuery("");
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      {/* Trigger hint */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        onClick={() => {
          setIsOpen(true);
          setQuery("");
        }}
        className="fixed bottom-6 right-6 z-50 flex items-center gap-2 px-3 py-2 rounded-xl bg-white/[0.04] border border-white/[0.08] backdrop-blur-sm text-xs text-zinc-500 hover:text-zinc-300 hover:border-indigo-500/20 transition-all shadow-lg"
      >
        <Command size={12} />
        <span className="hidden sm:inline">Ctrl+K</span>
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[70] bg-black/60 backdrop-blur-sm"
              onClick={() => setIsOpen(false)}
            />

            {/* Palette */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -20 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="fixed top-[20%] left-1/2 -translate-x-1/2 z-[80] w-[90%] max-w-lg"
            >
              <div className="glass-card rounded-2xl border border-white/[0.1] shadow-2xl overflow-hidden">
                {/* Search Input */}
                <div className="flex items-center gap-3 px-4 py-3 border-b border-white/[0.06]">
                  <Search size={16} className="text-zinc-500 shrink-0" />
                  <input
                    autoFocus
                    type="text"
                    placeholder="Search sections..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    className="flex-1 bg-transparent text-sm text-zinc-300 placeholder:text-zinc-600 focus:outline-none"
                  />
                  <kbd className="px-2 py-0.5 rounded text-[10px] text-zinc-600 bg-white/[0.04] border border-white/[0.08]">
                    ESC
                  </kbd>
                </div>

                {/* Results */}
                <div className="max-h-64 overflow-y-auto p-2">
                  {filtered.length === 0 ? (
                    <p className="text-xs text-zinc-600 text-center py-8">
                      No results found
                    </p>
                  ) : (
                    filtered.map((cmd) => (
                      <button
                        key={cmd.label}
                        onClick={() => navigate(cmd.href)}
                        className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left hover:bg-white/[0.04] transition-colors group"
                      >
                        <cmd.icon
                          size={16}
                          className="text-zinc-600 group-hover:text-indigo-400 transition-colors shrink-0"
                        />
                        <span className="text-sm text-zinc-400 group-hover:text-zinc-200 transition-colors flex-1">
                          {cmd.label}
                        </span>
                        <ArrowRight
                          size={12}
                          className="text-zinc-700 group-hover:text-indigo-400 transition-colors opacity-0 group-hover:opacity-100"
                        />
                      </button>
                    ))
                  )}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
