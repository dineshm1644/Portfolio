"use client";

import { motion } from "framer-motion";
import { Brain, Code, Coffee, Globe, Award } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import TiltCard from "@/components/ui/TiltCard";
import { CERTIFICATIONS } from "@/lib/constants";

const ICON_MAP: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  Brain,
  Code,
  Coffee,
  Globe,
};

export default function Certifications() {
  return (
    <section id="certifications" className="relative py-24 md:py-32">
      <div className="max-w-5xl mx-auto px-6">
        <SectionHeading
          label="Certifications"
          title="Credentials & Learning"
          description="Continuous learning is at the core of my engineering philosophy."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {CERTIFICATIONS.map((cert, i) => {
            const Icon = ICON_MAP[cert.icon] || Award;
            return (
              <TiltCard key={cert.title} className="rounded-2xl" maxTilt={10}>
                <motion.div
                  initial={{ opacity: 0, y: 30, scale: 0.95 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="group glass-card rounded-2xl p-6 text-center hover:border-indigo-500/20 hover:shadow-[0_0_40px_rgba(99,102,241,0.1)] transition-all duration-500 h-full"
                >
                  <motion.div
                    whileHover={{ rotate: [0, -10, 10, -5, 0], scale: 1.15 }}
                    transition={{ duration: 0.5 }}
                    className="w-14 h-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center mx-auto mb-4 group-hover:bg-indigo-500/20 transition-all duration-300"
                  >
                    <Icon size={24} className="text-indigo-400" />
                  </motion.div>
                  <h4 className="text-sm font-semibold text-white mb-1">{cert.title}</h4>
                  <p className="text-xs text-zinc-500">{cert.issuer}</p>
                </motion.div>
              </TiltCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
