"use client";

import { useEffect, useState } from "react";
import { motion, useSpring } from "framer-motion";

export default function CustomCursor() {
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [clicking, setClicking] = useState(false);

  const cursorX = useSpring(0, { stiffness: 500, damping: 40 });
  const cursorY = useSpring(0, { stiffness: 500, damping: 40 });
  const dotX = useSpring(0, { stiffness: 1200, damping: 50 });
  const dotY = useSpring(0, { stiffness: 1200, damping: 50 });

  useEffect(() => {
    // Only show on non-touch devices
    if (typeof window === "undefined" || "ontouchstart" in window) return;

    const handleMouseMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      dotX.set(e.clientX);
      dotY.set(e.clientY);
      if (!visible) setVisible(true);
    };

    const handleMouseDown = () => setClicking(true);
    const handleMouseUp = () => setClicking(false);
    const handleMouseLeave = () => setVisible(false);
    const handleMouseEnter = () => setVisible(true);

    // Detect hoverable elements
    const handleElementHover = () => {
      const onEnter = (e: Event) => {
        const el = e.target as HTMLElement;
        if (
          el.tagName === "A" ||
          el.tagName === "BUTTON" ||
          el.closest("a") ||
          el.closest("button") ||
          el.classList.contains("cursor-pointer")
        ) {
          setHovering(true);
        }
      };
      const onLeave = () => setHovering(false);

      document.addEventListener("mouseover", onEnter);
      document.addEventListener("mouseout", onLeave);

      return () => {
        document.removeEventListener("mouseover", onEnter);
        document.removeEventListener("mouseout", onLeave);
      };
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);
    const cleanupHover = handleElementHover();

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
      cleanupHover();
    };
  }, [cursorX, cursorY, dotX, dotY, visible]);

  if (typeof window !== "undefined" && "ontouchstart" in window) return null;

  return (
    <>
      {/* Outer ring */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999] hidden md:block"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: "-50%",
          translateY: "-50%",
        }}
      >
        <motion.div
          animate={{
            width: hovering ? 50 : clicking ? 24 : 36,
            height: hovering ? 50 : clicking ? 24 : 36,
            opacity: visible ? 1 : 0,
            borderColor: hovering
              ? "rgba(99, 102, 241, 0.6)"
              : "rgba(99, 102, 241, 0.25)",
          }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className="rounded-full border"
          style={{
            mixBlendMode: "difference",
          }}
        />
      </motion.div>

      {/* Inner dot */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999] hidden md:block"
        style={{
          x: dotX,
          y: dotY,
          translateX: "-50%",
          translateY: "-50%",
        }}
      >
        <motion.div
          animate={{
            width: hovering ? 8 : clicking ? 12 : 5,
            height: hovering ? 8 : clicking ? 12 : 5,
            opacity: visible ? 1 : 0,
            backgroundColor: hovering
              ? "rgba(99, 102, 241, 0.9)"
              : "rgba(255, 255, 255, 0.8)",
          }}
          transition={{ duration: 0.15 }}
          className="rounded-full"
        />
      </motion.div>
    </>
  );
}
