import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { PROFILE } from "@/lib/constants";

export const runtime = "nodejs";

/* ------------------------------------------------------------------ */
/*  POST /api/contact — delivers the contact form straight to the      */
/*  inbox over SMTP. Configure SMTP_HOST, SMTP_PORT, SMTP_USER,         */
/*  SMTP_PASS (and optionally SMTP_FROM, CONTACT_TO) in .env.local.     */
/* ------------------------------------------------------------------ */

const LIMITS = { name: 100, email: 200, subject: 150, message: 5000 } as const;
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const hits = new Map<string, number[]>();

type Payload = {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
  company?: unknown; // honeypot — real visitors never see this field
};

function singleLine(value: unknown, max: number) {
  return typeof value === "string" ? value.replace(/[\r\n]+/g, " ").trim().slice(0, max) : "";
}

function multiLine(value: unknown, max: number) {
  return typeof value === "string" ? value.replace(/\r\n?/g, "\n").trim().slice(0, max) : "";
}

function escapeHtml(value: string) {
  const map: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  return value.replace(/[&<>"']/g, (c) => map[c] ?? c);
}

function rateLimited(key: string) {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_PER_WINDOW;
}

function reply(status: number, body: Record<string, unknown>) {
  return NextResponse.json(body, { status });
}

export async function POST(request: Request) {
  let data: Payload;
  try {
    data = (await request.json()) as Payload;
  } catch {
    return reply(400, { ok: false, error: "Invalid request." });
  }

  // Bots fill every field, including the hidden one. Pretend it worked.
  if (typeof data.company === "string" && data.company.trim()) {
    return reply(200, { ok: true });
  }

  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown";
  if (rateLimited(ip)) {
    return reply(429, { ok: false, error: "Too many messages from this connection. Please try again in a few minutes." });
  }

  const name = singleLine(data.name, LIMITS.name);
  const email = singleLine(data.email, LIMITS.email);
  const subject = singleLine(data.subject, LIMITS.subject) || "Portfolio enquiry";
  const message = multiLine(data.message, LIMITS.message);

  if (!name || !email || !message) {
    return reply(400, { ok: false, error: "Name, email and message are required." });
  }
  if (!EMAIL_RE.test(email)) {
    return reply(400, { ok: false, error: "Please enter a valid email address." });
  }

  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const port = Number(process.env.SMTP_PORT ?? 587);
  if (!host || !user || !pass || Number.isNaN(port)) {
    console.error("[contact] SMTP is not configured: set SMTP_HOST, SMTP_PORT, SMTP_USER and SMTP_PASS.");
    return reply(503, { ok: false, error: "Email delivery is not configured on the server yet." });
  }

  const to = process.env.CONTACT_TO || PROFILE.email;
  const from = process.env.SMTP_FROM || `"Portfolio contact" <${user}>`;

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  });

  const text = [
    "New message from the portfolio contact form",
    "",
    `Name:    ${name}`,
    `Email:   ${email}`,
    `Subject: ${subject}`,
    "",
    message,
    "",
  ].join("\n");

  const html = `
    <div style="font-family:Segoe UI,Arial,sans-serif;font-size:15px;line-height:1.6;color:#111">
      <p style="margin:0 0 16px;font-size:13px;color:#666">New message from the portfolio contact form</p>
      <table style="border-collapse:collapse;margin-bottom:16px">
        <tr><td style="padding:2px 12px 2px 0;color:#666">Name</td><td style="padding:2px 0">${escapeHtml(name)}</td></tr>
        <tr><td style="padding:2px 12px 2px 0;color:#666">Email</td><td style="padding:2px 0"><a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></td></tr>
        <tr><td style="padding:2px 12px 2px 0;color:#666">Subject</td><td style="padding:2px 0">${escapeHtml(subject)}</td></tr>
      </table>
      <div style="white-space:pre-wrap;border-left:3px solid #8b5cf6;padding:8px 14px;background:#f7f5ff">${escapeHtml(message)}</div>
    </div>`;

  try {
    await transporter.sendMail({
      from,
      to,
      replyTo: `"${name.replace(/"/g, "")}" <${email}>`,
      subject: `[Portfolio] ${subject}`,
      text,
      html,
    });
  } catch (err) {
    console.error("[contact] send failed:", err);
    return reply(502, { ok: false, error: "The mail server rejected the message. Please try again or email me directly." });
  }

  return reply(200, { ok: true });
}
