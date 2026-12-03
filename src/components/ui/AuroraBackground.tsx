"use client";

export default function AuroraBackground({ intensity = 1 }: { intensity?: number }) {
  const o = (v: number) => Math.min(1, v * intensity);
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden>
      <div
        className="absolute -top-[35%] -left-[15%] w-[70%] h-[70%] rounded-full blur-[130px] animate-[aurora-1_11s_ease-in-out_infinite]"
        style={{ background: `rgba(139, 92, 246, ${o(0.16)})` }}
      />
      <div
        className="absolute -top-[20%] -right-[15%] w-[60%] h-[60%] rounded-full blur-[130px] animate-[aurora-2_13s_ease-in-out_infinite]"
        style={{ background: `rgba(34, 211, 238, ${o(0.09)})` }}
      />
      <div
        className="absolute -bottom-[30%] left-[15%] w-[55%] h-[55%] rounded-full blur-[140px] animate-[aurora-3_15s_ease-in-out_infinite]"
        style={{ background: `rgba(124, 58, 237, ${o(0.14)})` }}
      />
      <div
        className="absolute top-[25%] right-[5%] w-[40%] h-[40%] rounded-full blur-[110px] animate-[aurora-4_12s_ease-in-out_infinite]"
        style={{ background: `rgba(251, 191, 36, ${o(0.05)})` }}
      />
    </div>
  );
}
