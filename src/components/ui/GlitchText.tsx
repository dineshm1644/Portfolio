"use client";

import { useState } from "react";

interface GlitchTextProps {
  text: string;
  className?: string;
}

export default function GlitchText({ text, className = "" }: GlitchTextProps) {
  const [isHovering, setIsHovering] = useState(false);

  return (
    <span
      className={`relative inline-block ${className}`}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
    >
      <span className="relative z-10">{text}</span>
      {isHovering && (
        <>
          <span
            className="absolute inset-0 z-0 animate-[glitch-1_0.3s_infinite]"
            style={{ color: "#6366f1", clipPath: "polygon(0 0, 100% 0, 100% 35%, 0 35%)" }}
            aria-hidden
          >
            {text}
          </span>
          <span
            className="absolute inset-0 z-0 animate-[glitch-2_0.3s_infinite_0.1s]"
            style={{ color: "#8b5cf6", clipPath: "polygon(0 65%, 100% 65%, 100% 100%, 0 100%)" }}
            aria-hidden
          >
            {text}
          </span>
        </>
      )}
    </span>
  );
}
