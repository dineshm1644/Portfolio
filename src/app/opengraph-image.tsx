import { ImageResponse } from "next/og";
import { PROFILE } from "@/lib/constants";

export const alt = `${PROFILE.name} — ${PROFILE.role}. End-to-end ERP software: SQL Server, .NET 8, Next.js and Expo.`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const CHIPS = ["SQL Server", ".NET 8", "Next.js 16", "React 19", "Expo", "GST e-Invoice", "Claude Code"];

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          position: "relative",
          color: "#ffffff",
          fontFamily: "sans-serif",
          backgroundColor: "#07070f",
          backgroundImage: "linear-gradient(135deg, #07070f 0%, #130f2e 55%, #07101c 100%)",
        }}
      >
        {/* glows */}
        <div
          style={{
            position: "absolute",
            top: -260,
            left: -200,
            width: 760,
            height: 760,
            borderRadius: 9999,
            backgroundImage: "radial-gradient(circle, rgba(139,92,246,0.45) 0%, rgba(139,92,246,0) 65%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -300,
            right: -220,
            width: 760,
            height: 760,
            borderRadius: 9999,
            backgroundImage: "radial-gradient(circle, rgba(34,211,238,0.32) 0%, rgba(34,211,238,0) 65%)",
          }}
        />

        {/* top row */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <div
              style={{
                width: 60,
                height: 60,
                borderRadius: 18,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 24,
                fontWeight: 700,
                backgroundImage: "linear-gradient(135deg, #8b5cf6, #22d3ee)",
              }}
            >
              DM
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <div style={{ fontSize: 24, color: "#e4e4e7" }}>{PROFILE.role}</div>
              <div style={{ fontSize: 18, color: "#71717a" }}>{`${PROFILE.companyShort} · ${PROFILE.location}`}</div>
            </div>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "10px 18px",
              borderRadius: 999,
              border: "1px solid rgba(52,211,153,0.4)",
              backgroundColor: "rgba(52,211,153,0.10)",
              color: "#6ee7b7",
              fontSize: 20,
            }}
          >
            <div style={{ width: 10, height: 10, borderRadius: 999, backgroundColor: "#34d399" }} />
            <span>Live in production</span>
          </div>
        </div>

        {/* middle */}
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ display: "flex", alignItems: "baseline", fontSize: 118, fontWeight: 700, letterSpacing: -5, lineHeight: 1 }}>
            <span>{PROFILE.name}</span>
            <span style={{ color: "#fbbf24" }}>.</span>
          </div>
          <div style={{ fontSize: 34, color: "#d4d4d8", maxWidth: 980, lineHeight: 1.3 }}>
            I design the database, write the API and ship the screens — ERP software real businesses run on.
          </div>
        </div>

        {/* bottom chips */}
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          {CHIPS.map((c) => (
            <div
              key={c}
              style={{
                display: "flex",
                padding: "10px 18px",
                borderRadius: 999,
                fontSize: 20,
                color: c === "Claude Code" ? "#ffffff" : "#d4d4d8",
                border: c === "Claude Code" ? "1px solid rgba(139,92,246,0.8)" : "1px solid rgba(255,255,255,0.12)",
                backgroundColor: c === "Claude Code" ? "rgba(139,92,246,0.28)" : "rgba(255,255,255,0.05)",
              }}
            >
              {c}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size }
  );
}
