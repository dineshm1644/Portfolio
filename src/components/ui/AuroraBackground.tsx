"use client";

export default function AuroraBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Aurora blobs */}
      <div className="absolute -top-[40%] -left-[20%] w-[70%] h-[70%] rounded-full bg-indigo-600/[0.07] blur-[120px] animate-[aurora-1_8s_ease-in-out_infinite]" />
      <div className="absolute -top-[20%] -right-[20%] w-[60%] h-[60%] rounded-full bg-purple-600/[0.05] blur-[120px] animate-[aurora-2_10s_ease-in-out_infinite]" />
      <div className="absolute -bottom-[30%] left-[20%] w-[50%] h-[50%] rounded-full bg-violet-600/[0.06] blur-[120px] animate-[aurora-3_12s_ease-in-out_infinite]" />
      <div className="absolute top-[30%] right-[10%] w-[40%] h-[40%] rounded-full bg-blue-600/[0.04] blur-[100px] animate-[aurora-4_9s_ease-in-out_infinite]" />
    </div>
  );
}
