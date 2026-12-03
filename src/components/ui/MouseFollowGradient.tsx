"use client";

import { useEffect } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";

export default function MouseFollowGradient() {
  const mx = useMotionValue(50);
  const my = useMotionValue(35);
  const x = useSpring(mx, { stiffness: 60, damping: 20, mass: 0.6 });
  const y = useSpring(my, { stiffness: 60, damping: 20, mass: 0.6 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mx.set((e.clientX / window.innerWidth) * 100);
      my.set((e.clientY / window.innerHeight) * 100);
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [mx, my]);

  const background = useMotionTemplate`radial-gradient(700px circle at ${x}% ${y}%, rgba(139, 92, 246, 0.10), rgba(34, 211, 238, 0.03) 40%, transparent 65%)`;

  return (
    <motion.div
      aria-hidden
      className="fixed inset-0 pointer-events-none z-0 hidden md:block"
      style={{ background }}
    />
  );
}
