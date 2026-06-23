"use client";

import { motion } from "framer-motion";

const TECH_ITEMS = [
  "C#", ".NET 8", "ASP.NET Core", "Dapper", "SQL Server", "React.js", "Next.js",
  "TypeScript", "Material UI", "Zustand", "Tailwind CSS", "Expo", "Node.js",
  "JWT", "RBAC", "REST APIs", "Stored Procedures", "Git", "Qlik BI", "MSG91",
  "WebView2", "Zod", "React Hook Form", "Windows Forms", "Tally XML",
];

export default function TechMarquee() {
  const doubled = [...TECH_ITEMS, ...TECH_ITEMS];

  return (
    <div className="relative py-12 overflow-hidden">
      <div className="tech-marquee">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex gap-4 animate-marquee"
          style={{ width: "max-content" }}
        >
          {doubled.map((tech, i) => (
            <div
              key={`${tech}-${i}`}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.02] border border-white/[0.06] hover:border-indigo-500/20 hover:bg-white/[0.04] transition-all duration-300 whitespace-nowrap group"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-500/40 group-hover:bg-indigo-400 transition-colors" />
              <span className="text-xs text-zinc-500 group-hover:text-zinc-300 font-mono transition-colors">
                {tech}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
