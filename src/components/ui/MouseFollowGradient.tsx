"use client";

import { useEffect, useState } from "react";

export default function MouseFollowGradient() {
  const [pos, setPos] = useState({ x: 50, y: 50 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPos({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100,
      });
    };
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div
      className="fixed inset-0 pointer-events-none z-0 opacity-20 transition-all duration-1000"
      style={{
        background: `radial-gradient(600px circle at ${pos.x}% ${pos.y}%, rgba(99, 102, 241, 0.06), transparent 60%)`,
      }}
    />
  );
}
