"use client";

import { useEffect, useRef, type ReactNode } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTime,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { Database, Server, Monitor, Smartphone, type LucideIcon } from "lucide-react";
import { STACK_LAYERS } from "@/lib/constants";
import { useMediaQuery } from "@/hooks/useMediaQuery";

const ICONS: Record<string, LucideIcon> = { Database, Server, Monitor, Smartphone };

const BASE_X = 58; // isometric tilt (deg)
const BASE_Z = -34; // isometric turn (deg)
const REST_GAP = 76; // px between layers at rest
const HOVER_GAP = 108; // px between layers while hovered
const LAYER_W = 260;
const LAYER_H = 172;
const CX = "calc(50% - 88px)"; // stack centre, shifted left to leave room for the callouts
const BEAM_X = 30 - LAYER_W / 2; // beam near the front corner, relative to the layer centre
const BEAM_Y = LAYER_H / 2 - 30;

type Layer = (typeof STACK_LAYERS)[number];

/** Undoes the scene rotation so its children always face the viewer. */
function Billboard({
  rx,
  rz,
  lift = 0,
  origin = "center",
  className = "",
  style,
  children,
}: {
  rx: MotionValue<number>;
  rz: MotionValue<number>;
  lift?: number;
  origin?: "center" | "corner";
  className?: string;
  style?: React.CSSProperties;
  children: ReactNode;
}) {
  const negX = useTransform(rx, (v) => -v);
  const negZ = useTransform(rz, (v) => -v);
  const transform = useMotionTemplate`translateZ(${lift}px) rotateZ(${negZ}deg) rotateX(${negX}deg)`;
  return (
    <motion.div
      style={{ ...style, transform, transformStyle: "preserve-3d", transformOrigin: origin === "corner" ? "0 0" : "50% 50%" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function StackLayer({
  layer,
  i,
  spread,
  rx,
  rz,
}: {
  layer: Layer;
  i: number;
  spread: MotionValue<number>;
  rx: MotionValue<number>;
  rz: MotionValue<number>;
}) {
  const Icon = ICONS[layer.icon] ?? Database;
  const z = useTransform(spread, (s) => s * i);

  return (
    <motion.div
      className="absolute top-1/2"
      style={{
        left: CX,
        width: LAYER_W,
        height: LAYER_H,
        marginLeft: -LAYER_W / 2,
        marginTop: -LAYER_H / 2,
        z,
        transformStyle: "preserve-3d",
      }}
    >
      {/* thickness */}
      <div className="absolute inset-0 rounded-[20px] bg-black/70" style={{ transform: "translateZ(-14px)" }} />
      <div className="absolute inset-[1px] rounded-[20px] bg-[#05050c]/80" style={{ transform: "translateZ(-7px)" }} />

      {/* face */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.45 + i * 0.12, duration: 0.6 }}
        className="absolute inset-0 rounded-[20px] border overflow-hidden"
        style={{
          borderColor: `${layer.color}66`,
          background: `linear-gradient(135deg, ${layer.color}33 0%, rgba(11,11,28,0.95) 62%)`,
          boxShadow: `0 0 80px -24px ${layer.color}, inset 0 1px 0 rgba(255,255,255,0.08)`,
        }}
      >
        <div className="absolute inset-0 dot-pattern opacity-40" />
        <Icon size={88} strokeWidth={1} className="absolute -right-4 -bottom-6" style={{ color: `${layer.color}30` }} />
        <div className="absolute left-12 right-28 bottom-6 space-y-2.5">
          {[72, 46, 58].map((w, k) => (
            <div
              key={k}
              className="h-1.5 rounded-full"
              style={{ width: `${w}%`, background: `${layer.color}${k === 0 ? "70" : "2c"}` }}
            />
          ))}
        </div>
      </motion.div>

      {/* callout label, anchored at the layer's right corner and kept upright */}
      <Billboard rx={rx} rz={rz} lift={18} origin="corner" className="absolute w-0 h-0" style={{ left: LAYER_W - 6, top: LAYER_H - 6 }}>
        <motion.div
          initial={{ opacity: 0, x: -8 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.9 + i * 0.12, duration: 0.5 }}
          className="absolute left-0 top-0 -translate-y-1/2 flex items-center"
        >
          <span className="w-2 h-2 -ml-1 rounded-full" style={{ background: layer.color, boxShadow: `0 0 10px ${layer.color}` }} />
          <span className="w-6 h-px" style={{ background: `linear-gradient(90deg, ${layer.color}, rgba(255,255,255,0.15))` }} />
          <span className="rounded-xl pl-2 pr-3.5 py-2 flex items-center gap-2.5 whitespace-nowrap bg-[#0c0c1c]/95 border border-white/10 shadow-[0_14px_40px_-12px_rgba(0,0,0,0.9)]">
            <span
              className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
              style={{ background: `${layer.color}26`, color: layer.color }}
            >
              <Icon size={15} />
            </span>
            <span>
              <span className="block text-[12px] font-semibold text-white leading-tight">{layer.title}</span>
              <span className="block text-[10px] font-mono text-zinc-400 mt-0.5 leading-tight">{layer.sub}</span>
            </span>
          </span>
        </motion.div>
      </Billboard>
    </motion.div>
  );
}

/**
 * Interactive isometric stack: SQL Server → .NET 8 API → Next.js → Expo,
 * with a request beam and packets travelling between the layers.
 * Tilts with the pointer and spreads apart on hover.
 */
export default function FullStackTower() {
  const reduce = useMediaQuery("(prefers-reduced-motion: reduce)");
  const fine = useMediaQuery("(hover: hover) and (pointer: fine)");
  const ref = useRef<HTMLDivElement>(null);

  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const sx = useSpring(mx, { stiffness: 70, damping: 18 });
  const sy = useSpring(my, { stiffness: 70, damping: 18 });
  const rx = useTransform(sy, [0, 1], [BASE_X + 7, BASE_X - 7]);
  const rz = useTransform(sx, [0, 1], [BASE_Z - 9, BASE_Z + 9]);
  const sceneTransform = useMotionTemplate`rotateX(${rx}deg) rotateZ(${rz}deg)`;

  const spread = useSpring(0, { stiffness: 55, damping: 15, mass: 0.9 });
  useEffect(() => {
    if (reduce) {
      spread.jump(REST_GAP);
      return;
    }
    const t = setTimeout(() => spread.set(REST_GAP), 500);
    return () => clearTimeout(t);
  }, [spread, reduce]);

  const beamH = useTransform(spread, (s) => s * (STACK_LAYERS.length - 1) + 18);
  const beamHalf = useTransform(beamH, (h) => h / 2);
  const beamTop = useTransform(beamHalf, (h) => BEAM_Y - h);
  const beamTransform = useMotionTemplate`translateZ(${beamHalf}px) rotateX(90deg)`;

  const time = useTime();
  const p1 = useTransform(time, (t) => (Math.sin(t / 1100) + 1) / 2);
  const p2 = useTransform(time, (t) => (Math.sin(t / 1100 + Math.PI) + 1) / 2);
  const z1 = useTransform([p1, beamH], (v) => (v[0] as number) * (v[1] as number));
  const z2 = useTransform([p2, beamH], (v) => (v[0] as number) * (v[1] as number));

  const onMove = (e: React.MouseEvent) => {
    if (!fine || reduce) return;
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    mx.set((e.clientX - r.left) / r.width);
    my.set((e.clientY - r.top) / r.height);
  };
  const onEnter = () => {
    if (fine && !reduce) spread.set(HOVER_GAP);
  };
  const onLeave = () => {
    mx.set(0.5);
    my.set(0.5);
    spread.set(REST_GAP);
  };

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      role="img"
      aria-label="Full-stack architecture: SQL Server, .NET 8 Web API, Next.js and Expo layers"
      className="relative w-full max-w-[600px] mx-auto h-[340px] sm:h-[450px] lg:h-[540px] select-none"
    >
      <div className="absolute inset-8 rounded-full bg-violet/25 blur-[120px] pointer-events-none" />

      <div className={`absolute inset-0 origin-center scale-[0.6] sm:scale-[0.8] lg:scale-100 ${reduce ? "" : "animate-float"}`}>
        <div className="absolute inset-0 translate-y-6" style={{ perspective: 1600 }}>
          <motion.div className="absolute inset-0" style={{ transform: sceneTransform, transformStyle: "preserve-3d" }}>
            {/* floor glow */}
            <div
              className="absolute top-1/2 w-[420px] h-[300px] -ml-[210px] -mt-[150px] rounded-full"
              style={{
                left: CX,
                transform: "translateZ(-44px)",
                background:
                  "radial-gradient(ellipse at center, rgba(139,92,246,0.38), rgba(34,211,238,0.10) 55%, transparent 72%)",
                filter: "blur(18px)",
              }}
            />

            {STACK_LAYERS.map((layer, i) => (
              <StackLayer key={layer.key} layer={layer} i={i} spread={spread} rx={rx} rz={rz} />
            ))}

            {/* request beam up the front corner of the stack */}
            <motion.div
              className="absolute top-1/2 w-[2px] rounded-full"
              style={{
                left: CX,
                marginLeft: BEAM_X - 1,
                marginTop: beamTop,
                height: beamH,
                transform: beamTransform,
                background: "linear-gradient(180deg, rgba(34,211,238,0.95), rgba(139,92,246,0.95), rgba(251,191,36,0.95))",
                boxShadow: "0 0 18px rgba(139,92,246,0.9)",
              }}
            />

            {/* packets */}
            {!reduce &&
              [z1, z2].map((z, k) => (
                <motion.div
                  key={k}
                  className="absolute top-1/2"
                  style={{ left: CX, marginLeft: BEAM_X, marginTop: BEAM_Y, z, transformStyle: "preserve-3d" }}
                >
                  <Billboard rx={rx} rz={rz} className="absolute -ml-1.5 -mt-1.5">
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{
                        background: k === 0 ? "#22d3ee" : "#fbbf24",
                        boxShadow: `0 0 16px 4px ${k === 0 ? "rgba(34,211,238,0.6)" : "rgba(251,191,36,0.55)"}`,
                      }}
                    />
                  </Billboard>
                </motion.div>
              ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
