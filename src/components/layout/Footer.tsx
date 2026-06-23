"use client";

import { motion } from "framer-motion";
import { Mail, Heart, Terminal } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/SocialIcons";
import { SOCIAL_LINKS } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="relative border-t border-white/[0.06] bg-[#050508]">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo & Copyright */}
          <div className="flex flex-col items-center md:items-start gap-2">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                <Terminal size={14} className="text-white" />
              </div>
              <span className="font-semibold text-white text-sm">
                Dinesh<span className="text-indigo-400">.dev</span>
              </span>
            </div>
            <p className="text-xs text-zinc-500">
              &copy; {new Date().getFullYear()} Dinesh M. All rights reserved.
            </p>
          </div>

          {/* Built With */}
          <div className="flex items-center gap-1 text-xs text-zinc-500">
            Built with
            <Heart size={12} className="text-red-400 fill-red-400 mx-1" />
            using Next.js, Tailwind & Framer Motion
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-3">
            {[
              { icon: GithubIcon, href: SOCIAL_LINKS.github, label: "GitHub" },
              { icon: LinkedinIcon, href: SOCIAL_LINKS.linkedin, label: "LinkedIn" },
              { icon: Mail, href: `mailto:${SOCIAL_LINKS.email}`, label: "Email" },
            ].map(({ icon: Icon, href, label }) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-white/[0.04] border border-white/[0.06] flex items-center justify-center text-zinc-400 hover:text-white hover:border-indigo-500/30 transition-all"
                whileHover={{ y: -2, scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                aria-label={label}
              >
                <Icon size={16} />
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
