"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useMediaQuery } from "@/hooks/useMediaQuery";

export default function CustomCursor() {
  const enabled = useMediaQuery("(hover: hover) and (pointer: fine)");
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [clicking, setClicking] = useState(false);

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);
  const ringX = useSpring(rawX, { stiffness: 420, damping: 36, mass: 0.6 });
  const ringY = useSpring(rawY, { stiffness: 420, damping: 36, mass: 0.6 });

  useEffect(() => {
    if (!enabled) return;
    document.body.classList.add("has-custom-cursor");

    const onMove = (e: MouseEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      setVisible(true);
    };
    const onDown = () => setClicking(true);
    const onUp = () => setClicking(false);
    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);
    const onOver = (e: Event) => {
      const el = e.target as HTMLElement | null;
      if (!el) return;
      const interactive = el.closest("a, button, [role='button'], input, textarea, select, [data-cursor='hover']");
      setHovering(Boolean(interactive));
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);
    document.addEventListener("mouseover", onOver);

    return () => {
      document.body.classList.remove("has-custom-cursor");
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
      document.removeEventListener("mouseover", onOver);
    };
  }, [enabled, rawX, rawY]);

  if (!enabled) return null;

  const ringSize = hovering ? 56 : clicking ? 22 : 34;

  return (
    <>
      {/* Trailing ring */}
      <motion.div
        aria-hidden
        className="fixed top-0 left-0 pointer-events-none z-[9999]"
        style={{ x: ringX, y: ringY, translateX: "-50%", translateY: "-50%" }}
      >
        <motion.div
          animate={{
            width: ringSize,
            height: ringSize,
            opacity: visible ? 1 : 0,
            borderColor: hovering ? "rgba(34, 211, 238, 0.9)" : "rgba(167, 139, 250, 0.55)",
            backgroundColor: hovering ? "rgba(34, 211, 238, 0.08)" : "rgba(139, 92, 246, 0)",
          }}
          transition={{ type: "spring", stiffness: 300, damping: 24 }}
          className="rounded-full border"
        />
      </motion.div>

      {/* Dot */}
      <motion.div
        aria-hidden
        className="fixed top-0 left-0 pointer-events-none z-[9999]"
        style={{ x: rawX, y: rawY, translateX: "-50%", translateY: "-50%" }}
      >
        <motion.div
          animate={{
            width: hovering ? 6 : clicking ? 10 : 5,
            height: hovering ? 6 : clicking ? 10 : 5,
            opacity: visible ? 1 : 0,
            backgroundColor: hovering ? "#22d3ee" : "#ffffff",
          }}
          transition={{ duration: 0.15 }}
          className="rounded-full shadow-[0_0_12px_rgba(167,139,250,0.9)]"
        />
      </motion.div>
    </>
  );
}
