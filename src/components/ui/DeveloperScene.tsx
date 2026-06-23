"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const SPEECH_LINES = [
  { text: "Hey! I'm Dinesh M", delay: 1.0 },
  { text: "Full Stack Developer", delay: 3.5 },
  { text: "I build Enterprise ERP systems", delay: 6.0 },
  { text: "at Finefix Info Tech", delay: 9.0 },
  { text: ".NET 8 | React | SQL Server", delay: 11.5 },
];

const CODE_SNIPPETS = [
  "const api = new Router();",
  "SELECT * FROM Accounts",
  "export default function App()",
  "JWT.verify(token, secret)",
  "[HttpGet] GetModules()",
  "zustand.create(store)",
  "CREATE PROCEDURE sp_Get",
  "async Task<IActionResult>",
];

function FloatingCode() {
  const [snippets, setSnippets] = useState<
    Array<{ id: number; text: string; x: number }>
  >([]);

  useEffect(() => {
    let id = 0;
    const interval = setInterval(() => {
      const text = CODE_SNIPPETS[id % CODE_SNIPPETS.length];
      setSnippets((prev) => [
        ...prev.slice(-6),
        { id: id++, text, x: Math.random() * 50 + 25 },
      ]);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      <AnimatePresence>
        {snippets.map((s) => (
          <motion.div
            key={s.id}
            initial={{ opacity: 0, y: 250, x: `${s.x}%` }}
            animate={{ opacity: [0, 0.35, 0.35, 0], y: -50 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 7, ease: "linear" }}
            className="absolute text-[10px] font-mono text-indigo-400/25 whitespace-nowrap"
          >
            {s.text}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}

function SpeechBubble({
  text,
  delay,
  index,
}: {
  text: string;
  delay: number;
  index: number;
}) {
  const [displayed, setDisplayed] = useState("");
  const [started, setStarted] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setStarted(true), delay * 1000);
    return () => clearTimeout(t);
  }, [delay]);

  useEffect(() => {
    if (!started) return;
    let i = 0;
    const interval = setInterval(() => {
      if (i <= text.length) {
        setDisplayed(text.slice(0, i));
        i++;
      } else {
        clearInterval(interval);
        setDone(true);
      }
    }, 45);
    return () => clearInterval(interval);
  }, [started, text]);

  if (!started) return null;

  const isHighlight = index === 0;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85, y: 8 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className={`relative px-4 py-2.5 rounded-2xl backdrop-blur-sm ${
        isHighlight
          ? "bg-indigo-500/20 border border-indigo-400/30 rounded-bl-sm"
          : "bg-white/[0.05] border border-white/[0.08] rounded-bl-sm"
      }`}
    >
      <span className={`text-xs leading-relaxed ${isHighlight ? "text-indigo-200 font-semibold" : "text-zinc-300 font-mono"}`}>
        {displayed}
        {!done && <span className="typing-cursor text-indigo-400 ml-0.5">|</span>}
      </span>
    </motion.div>
  );
}

function RealisticDeveloper() {
  return (
    <motion.svg
      viewBox="0 0 420 480"
      className="w-full h-full"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <defs>
        {/* Skin gradient */}
        <radialGradient id="skin" cx="50%" cy="40%" r="55%">
          <stop offset="0%" stopColor="#c8956c" />
          <stop offset="70%" stopColor="#b8845c" />
          <stop offset="100%" stopColor="#a0724e" />
        </radialGradient>
        {/* Hair gradient */}
        <linearGradient id="hair-grad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#1a1a2a" />
          <stop offset="100%" stopColor="#111118" />
        </linearGradient>
        {/* Shirt gradient */}
        <linearGradient id="shirt-grad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#2a2a52" />
          <stop offset="100%" stopColor="#1e1e3e" />
        </linearGradient>
        {/* Desk gradient */}
        <linearGradient id="desk-fill" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#1a1a30" />
          <stop offset="50%" stopColor="#222244" />
          <stop offset="100%" stopColor="#1a1a30" />
        </linearGradient>
        {/* Chair gradient */}
        <linearGradient id="chair-grad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#161630" />
          <stop offset="100%" stopColor="#0e0e22" />
        </linearGradient>
        {/* Screen glow */}
        <radialGradient id="screen-glow" cx="50%" cy="50%" r="70%">
          <stop offset="0%" stopColor="rgba(99,102,241,0.08)" />
          <stop offset="100%" stopColor="transparent" />
        </radialGradient>
        {/* Shadow */}
        <filter id="shadow-sm">
          <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#000" floodOpacity="0.3" />
        </filter>
        <filter id="glow">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* ===== SCENE BACKGROUND ===== */}
      {/* Floor shadow */}
      <ellipse cx="210" cy="440" rx="160" ry="12" fill="rgba(0,0,0,0.2)" />

      {/* ===== CHAIR ===== */}
      <motion.g
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.6 }}
      >
        {/* Chair back */}
        <rect x="155" y="240" width="110" height="80" rx="12" fill="url(#chair-grad)" stroke="rgba(99,102,241,0.08)" strokeWidth="1" />
        <rect x="160" y="245" width="100" height="70" rx="10" fill="#12122a" />
        {/* Chair seat */}
        <rect x="150" y="320" width="120" height="16" rx="8" fill="url(#chair-grad)" stroke="rgba(99,102,241,0.08)" strokeWidth="1" />
        {/* Chair pole */}
        <rect x="205" y="336" width="10" height="35" rx="4" fill="#161630" />
        {/* Chair base */}
        <ellipse cx="210" cy="375" rx="40" ry="6" fill="#12122a" />
        {/* Chair wheels */}
        <circle cx="175" cy="378" r="4" fill="#0e0e20" />
        <circle cx="245" cy="378" r="4" fill="#0e0e20" />
        <circle cx="210" cy="380" r="4" fill="#0e0e20" />
      </motion.g>

      {/* ===== DESK ===== */}
      <motion.g
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.6 }}
      >
        {/* Desk top */}
        <rect x="50" y="305" width="320" height="12" rx="4" fill="url(#desk-fill)" stroke="rgba(99,102,241,0.06)" strokeWidth="1" />
        {/* Desk legs */}
        <rect x="70" y="317" width="6" height="65" rx="3" fill="#1a1a30" />
        <rect x="344" y="317" width="6" height="65" rx="3" fill="#1a1a30" />
        {/* Cross bar */}
        <rect x="70" y="360" width="280" height="4" rx="2" fill="#151528" />
      </motion.g>

      {/* ===== MONITOR ===== */}
      <motion.g
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.6 }}
      >
        {/* Monitor stand */}
        <rect x="195" y="270" width="30" height="35" rx="4" fill="#1a1a30" />
        <rect x="180" y="296" width="60" height="9" rx="4" fill="#1a1a30" />

        {/* Monitor frame */}
        <rect x="105" y="175" width="210" height="100" rx="8" fill="#0a0a18" stroke="rgba(99,102,241,0.15)" strokeWidth="1.5" filter="url(#shadow-sm)" />

        {/* Screen */}
        <rect x="112" y="182" width="196" height="84" rx="4" fill="#0d0d1a" />

        {/* Screen glow overlay */}
        <rect x="112" y="182" width="196" height="84" rx="4" fill="url(#screen-glow)" />

        {/* Code lines on screen */}
        <motion.rect x="122" y="194" width="45" height="3" rx="1.5" fill="#6366f1"
          initial={{ width: 0 }} animate={{ width: 45 }} transition={{ delay: 1.0, duration: 0.5 }} />
        <motion.rect x="122" y="202" width="70" height="3" rx="1.5" fill="#8b5cf6"
          initial={{ width: 0 }} animate={{ width: 70 }} transition={{ delay: 1.2, duration: 0.5 }} />
        <motion.rect x="132" y="210" width="35" height="3" rx="1.5" fill="#a78bfa"
          initial={{ width: 0 }} animate={{ width: 35 }} transition={{ delay: 1.4, duration: 0.5 }} />
        <motion.rect x="132" y="218" width="55" height="3" rx="1.5" fill="#818cf8"
          initial={{ width: 0 }} animate={{ width: 55 }} transition={{ delay: 1.6, duration: 0.5 }} />
        <motion.rect x="122" y="226" width="80" height="3" rx="1.5" fill="#6366f1"
          initial={{ width: 0 }} animate={{ width: 80 }} transition={{ delay: 1.8, duration: 0.5 }} />
        <motion.rect x="132" y="234" width="40" height="3" rx="1.5" fill="#a78bfa"
          initial={{ width: 0 }} animate={{ width: 40 }} transition={{ delay: 2.0, duration: 0.5 }} />
        <motion.rect x="122" y="242" width="60" height="3" rx="1.5" fill="#8b5cf6"
          initial={{ width: 0 }} animate={{ width: 60 }} transition={{ delay: 2.2, duration: 0.5 }} />
        <motion.rect x="132" y="250" width="30" height="3" rx="1.5" fill="#6366f1"
          initial={{ width: 0 }} animate={{ width: 30 }} transition={{ delay: 2.4, duration: 0.5 }} />

        {/* Line numbers */}
        {[194, 202, 210, 218, 226, 234, 242, 250].map((y, i) => (
          <text key={i} x="115" y={y + 3} fontSize="4" fill="rgba(99,102,241,0.2)" fontFamily="monospace">{i + 1}</text>
        ))}

        {/* Monitor webcam dot */}
        <circle cx="210" cy="178" r="1.5" fill="#2a2a3e" />

        {/* Screen pulse glow */}
        <motion.rect x="105" y="175" width="210" height="100" rx="8" fill="none"
          animate={{ filter: ["drop-shadow(0 0 4px rgba(99,102,241,0.05))", "drop-shadow(0 0 12px rgba(99,102,241,0.12))", "drop-shadow(0 0 4px rgba(99,102,241,0.05))"] }}
          transition={{ duration: 4, repeat: Infinity }}
        />
      </motion.g>

      {/* ===== KEYBOARD ===== */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}>
        <rect x="155" y="290" width="110" height="12" rx="3" fill="#12122a" stroke="rgba(99,102,241,0.08)" strokeWidth="0.5" />
        {/* Key rows */}
        {[0, 1, 2].map((row) =>
          Array.from({ length: 10 - row }).map((_, col) => (
            <motion.rect
              key={`${row}-${col}`}
              x={162 + col * 10 + row * 3}
              y={292 + row * 3}
              width="7" height="2" rx="0.5"
              fill={`rgba(99,102,241,${0.06 + Math.random() * 0.06})`}
              animate={{ fill: [`rgba(99,102,241,${0.06})`, `rgba(99,102,241,${0.15})`, `rgba(99,102,241,${0.06})`] }}
              transition={{ duration: 0.3, repeat: Infinity, delay: Math.random() * 2, repeatDelay: Math.random() * 3 + 1 }}
            />
          ))
        )}
      </motion.g>

      {/* ===== PERSON ===== */}
      <motion.g
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* ---- TORSO ---- */}
        <motion.g animate={{ y: [0, -1.5, 0] }} transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}>
          {/* Shoulders & body */}
          <path d="M170 265 Q170 240 190 235 L230 235 Q250 240 250 265 L250 310 Q250 318 242 318 L178 318 Q170 318 170 310Z"
            fill="url(#shirt-grad)" />

          {/* Collar / V-neck */}
          <path d="M195 235 L210 255 L225 235" stroke="rgba(99,102,241,0.15)" strokeWidth="1" fill="none" />

          {/* Shirt detail - pocket */}
          <rect x="224" y="252" width="14" height="16" rx="2" fill="none" stroke="rgba(99,102,241,0.08)" strokeWidth="0.5" />

          {/* ---- NECK ---- */}
          <rect x="198" y="220" width="24" height="18" rx="6" fill="url(#skin)" />

          {/* ---- HEAD ---- */}
          <motion.g animate={{ rotate: [0, 0.5, -0.5, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }} style={{ transformOrigin: "210px 190px" }}>
            {/* Face shape */}
            <ellipse cx="210" cy="195" rx="30" ry="34" fill="url(#skin)" />

            {/* Ear left */}
            <ellipse cx="180" cy="198" rx="5" ry="8" fill="#b8845c" />
            <ellipse cx="180" cy="198" rx="3" ry="5" fill="#a0724e" />

            {/* Ear right */}
            <ellipse cx="240" cy="198" rx="5" ry="8" fill="#b8845c" />
            <ellipse cx="240" cy="198" rx="3" ry="5" fill="#a0724e" />

            {/* Hair */}
            <path d="M180 190 Q180 158 210 155 Q240 158 240 190 Q240 175 230 168 Q220 162 210 162 Q200 162 190 168 Q180 175 180 190Z"
              fill="url(#hair-grad)" />
            {/* Hair sides */}
            <path d="M180 190 Q177 180 179 170" stroke="#111118" strokeWidth="4" fill="none" strokeLinecap="round" />
            <path d="M240 190 Q243 180 241 170" stroke="#111118" strokeWidth="4" fill="none" strokeLinecap="round" />
            {/* Hair top volume */}
            <path d="M185 168 Q195 155 210 153 Q225 155 235 168" stroke="#111118" strokeWidth="3" fill="none" />

            {/* Eyebrows */}
            <path d="M195 185 Q200 182 205 184" stroke="#2a2a35" strokeWidth="1.5" fill="none" strokeLinecap="round" />
            <path d="M215 184 Q220 182 225 185" stroke="#2a2a35" strokeWidth="1.5" fill="none" strokeLinecap="round" />

            {/* Eyes with blink */}
            <motion.g
              animate={{ scaleY: [1, 0.05, 1] }}
              transition={{ duration: 0.18, repeat: Infinity, repeatDelay: 3.5 }}
              style={{ transformOrigin: "210px 193px" }}
            >
              {/* Eye whites */}
              <ellipse cx="200" cy="193" rx="7" ry="5" fill="#fff" opacity="0.95" />
              <ellipse cx="220" cy="193" rx="7" ry="5" fill="#fff" opacity="0.95" />
              {/* Irises */}
              <motion.circle cx="201" cy="193" r="3.5" fill="#3b2a1a"
                animate={{ cx: [201, 203, 201, 199, 201] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              />
              <motion.circle cx="221" cy="193" r="3.5" fill="#3b2a1a"
                animate={{ cx: [221, 223, 221, 219, 221] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              />
              {/* Pupils */}
              <motion.circle cx="201" cy="193" r="1.8" fill="#111"
                animate={{ cx: [201, 203, 201, 199, 201] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              />
              <motion.circle cx="221" cy="193" r="1.8" fill="#111"
                animate={{ cx: [221, 223, 221, 219, 221] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              />
              {/* Eye shine */}
              <circle cx="203" cy="191" r="1" fill="#fff" opacity="0.8" />
              <circle cx="223" cy="191" r="1" fill="#fff" opacity="0.8" />
            </motion.g>

            {/* Nose */}
            <path d="M208 200 Q210 206 212 200" stroke="#9a7050" strokeWidth="1" fill="none" opacity="0.5" />

            {/* Mouth - gentle smile */}
            <motion.path
              d="M202 210 Q210 216 218 210"
              stroke="#8a5e42" strokeWidth="1.5" fill="none" strokeLinecap="round"
              animate={{ d: ["M202 210 Q210 216 218 210", "M203 210 Q210 215 217 210", "M202 210 Q210 216 218 210"] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            />
          </motion.g>

          {/* ---- ARMS ---- */}
          {/* Left arm */}
          <motion.path
            d="M170 248 Q152 270 160 290"
            stroke="url(#shirt-grad)" strokeWidth="18" fill="none" strokeLinecap="round"
            animate={{ d: ["M170 248 Q152 270 160 290", "M170 248 Q150 268 158 288", "M170 248 Q152 270 160 290"] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          />
          {/* Left hand */}
          <motion.ellipse cx="162" cy="293" rx="8" ry="6" fill="url(#skin)"
            animate={{ cx: [162, 160, 162], cy: [293, 291, 293] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          />
          {/* Left fingers on keyboard */}
          <motion.g animate={{ x: [-1, 1, -1] }} transition={{ duration: 0.6, repeat: Infinity }}>
            <rect x="155" y="295" width="3" height="4" rx="1.5" fill="url(#skin)" />
            <rect x="159" y="294" width="3" height="5" rx="1.5" fill="url(#skin)" />
            <rect x="163" y="295" width="3" height="4" rx="1.5" fill="url(#skin)" />
          </motion.g>

          {/* Right arm */}
          <motion.path
            d="M250 248 Q268 270 260 290"
            stroke="url(#shirt-grad)" strokeWidth="18" fill="none" strokeLinecap="round"
            animate={{ d: ["M250 248 Q268 270 260 290", "M250 248 Q270 268 262 288", "M250 248 Q268 270 260 290"] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
          />
          {/* Right hand */}
          <motion.ellipse cx="258" cy="293" rx="8" ry="6" fill="url(#skin)"
            animate={{ cx: [258, 260, 258], cy: [293, 291, 293] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
          />
          {/* Right fingers on keyboard */}
          <motion.g animate={{ x: [1, -1, 1] }} transition={{ duration: 0.7, repeat: Infinity, delay: 0.15 }}>
            <rect x="253" y="295" width="3" height="4" rx="1.5" fill="url(#skin)" />
            <rect x="257" y="294" width="3" height="5" rx="1.5" fill="url(#skin)" />
            <rect x="261" y="295" width="3" height="4" rx="1.5" fill="url(#skin)" />
          </motion.g>
        </motion.g>
      </motion.g>

      {/* ===== COFFEE MUG ===== */}
      <motion.g
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.9, type: "spring" }}
        style={{ transformOrigin: "320px 295px" }}
      >
        <rect x="310" y="285" width="20" height="22" rx="4" fill="#1a1a2e" stroke="rgba(99,102,241,0.12)" strokeWidth="1" />
        <path d="M330 290 Q338 290 338 298 Q338 306 330 306" stroke="rgba(99,102,241,0.12)" strokeWidth="1" fill="none" />
        {/* Coffee surface */}
        <ellipse cx="320" cy="290" rx="8" ry="2" fill="#2a1a10" opacity="0.6" />
        {/* Steam */}
        <motion.path d="M316 282 Q318 272 315 262" stroke="rgba(255,255,255,0.06)" strokeWidth="1.5" fill="none" strokeLinecap="round"
          animate={{ opacity: [0.02, 0.08, 0.02], y: [0, -3, 0] }}
          transition={{ duration: 2.5, repeat: Infinity }}
        />
        <motion.path d="M322 280 Q324 268 321 258" stroke="rgba(255,255,255,0.04)" strokeWidth="1.5" fill="none" strokeLinecap="round"
          animate={{ opacity: [0.03, 0.09, 0.03], y: [0, -4, 0] }}
          transition={{ duration: 3, repeat: Infinity, delay: 0.8 }}
        />
      </motion.g>

      {/* ===== PHONE on desk ===== */}
      <motion.g
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1 }}
      >
        <rect x="80" y="288" width="18" height="30" rx="3" fill="#0a0a18" stroke="rgba(99,102,241,0.1)" strokeWidth="0.5" transform="rotate(-10 89 303)" />
        <motion.rect x="83" y="292" width="12" height="22" rx="2" fill="#0f0f1e" transform="rotate(-10 89 303)"
          animate={{ fill: ["#0f0f1e", "#111125", "#0f0f1e"] }}
          transition={{ duration: 3, repeat: Infinity }}
        />
      </motion.g>

      {/* ===== AMBIENT PARTICLES ===== */}
      {[
        { cx: 90, cy: 200, r: 1.5, delay: 0 },
        { cx: 330, cy: 190, r: 1.2, delay: 1.2 },
        { cx: 70, cy: 250, r: 1, delay: 2.4 },
        { cx: 350, cy: 240, r: 1.3, delay: 0.8 },
        { cx: 110, cy: 170, r: 0.8, delay: 1.8 },
        { cx: 310, cy: 170, r: 1, delay: 3 },
      ].map((p, i) => (
        <motion.circle
          key={i}
          cx={p.cx} cy={p.cy} r={p.r}
          fill="#6366f1"
          animate={{ opacity: [0, 0.5, 0], y: [0, -25, -50], scale: [1, 1.5, 0] }}
          transition={{ duration: 4, repeat: Infinity, delay: p.delay, ease: "easeOut" }}
        />
      ))}
    </motion.svg>
  );
}

export default function DeveloperScene() {
  return (
    <div className="relative w-full max-w-lg mx-auto" style={{ aspectRatio: "420/480" }}>
      {/* Floating code snippets */}
      <FloatingCode />

      {/* Glow behind character */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-56 h-56 rounded-full bg-indigo-500/[0.05] blur-[80px]" />
      </div>

      {/* Character */}
      <div className="relative z-10 w-full h-full">
        <RealisticDeveloper />
      </div>

      {/* Speech Bubbles */}
      <div className="absolute top-[5%] right-[-5%] md:right-[-12%] flex flex-col gap-2.5 z-20 w-[210px]">
        {SPEECH_LINES.map((line, i) => (
          <SpeechBubble
            key={line.text}
            text={line.text}
            delay={line.delay}
            index={i}
          />
        ))}
      </div>
    </div>
  );
}
