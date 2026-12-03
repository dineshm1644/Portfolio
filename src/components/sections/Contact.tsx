"use client";

import { useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Phone, MapPin, ArrowUpRight, Copy, Check, Send, Download, LoaderCircle, TriangleAlert } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/SocialIcons";
import SectionHeading from "@/components/ui/SectionHeading";
import MagneticButton from "@/components/ui/MagneticButton";
import { PROFILE } from "@/lib/constants";

const ease = [0.22, 1, 0.36, 1] as const;

const METHODS = [
  { Icon: Mail, label: "Email", value: PROFILE.email, href: `mailto:${PROFILE.email}`, copy: PROFILE.email },
  { Icon: Phone, label: "Phone", value: PROFILE.phone, href: `tel:${PROFILE.phoneRaw}`, copy: PROFILE.phoneRaw },
  { Icon: LinkedinIcon, label: "LinkedIn", value: PROFILE.linkedinHandle, href: PROFILE.linkedin },
  { Icon: GithubIcon, label: "GitHub", value: `@${PROFILE.githubHandle}`, href: PROFILE.github },
  { Icon: MapPin, label: "Location", value: PROFILE.locationFull, href: "https://maps.google.com/?q=Avinashi,Tiruppur" },
];

const inputCls =
  "w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/[0.08] text-sm text-zinc-200 placeholder:text-zinc-600 focus:outline-none focus:border-violet/60 focus:ring-2 focus:ring-violet/20 transition-all disabled:opacity-60";

type Status =
  | { state: "idle" }
  | { state: "sending" }
  | { state: "sent" }
  | { state: "error"; message: string };

export default function Contact() {
  const [copied, setCopied] = useState<string | null>(null);
  const [status, setStatus] = useState<Status>({ state: "idle" });
  const sending = status.state === "sending";

  const copy = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(key);
      setTimeout(() => setCopied(null), 1800);
    } catch {
      /* clipboard unavailable — ignore */
    }
  };

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (sending) return;
    const form = e.currentTarget;
    const fd = new FormData(form);
    const payload = {
      name: String(fd.get("name") ?? ""),
      email: String(fd.get("email") ?? ""),
      subject: String(fd.get("subject") ?? ""),
      message: String(fd.get("message") ?? ""),
      company: String(fd.get("company") ?? ""),
    };

    setStatus({ state: "sending" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
      if (!res.ok || !data?.ok) {
        throw new Error(data?.error || "Something went wrong while sending your message.");
      }
      form.reset();
      setStatus({ state: "sent" });
      setTimeout(() => setStatus((s) => (s.state === "sent" ? { state: "idle" } : s)), 6000);
    } catch (err) {
      setStatus({
        state: "error",
        message: err instanceof Error ? err.message : "Something went wrong while sending your message.",
      });
    }
  };

  return (
    <section id="contact" className="relative py-28 md:py-36 overflow-hidden">
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] rounded-full bg-violet/[0.08] blur-[180px] pointer-events-none" />
      <div className="relative max-w-6xl mx-auto px-6">
        <SectionHeading
          index="08"
          eyebrow="Contact"
          title="Let's build something"
          accent="that ships."
          description={
            <>
              Open to full-time roles and technical consulting. Based in{" "}
              <span className="text-zinc-200">{PROFILE.location}</span>, happy to work remote.
            </>
          }
        />

        <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-6">
          {/* methods */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, ease }}
            className="space-y-3"
          >
            {METHODS.map((m, i) => (
              <motion.div
                key={m.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07, duration: 0.5, ease }}
                className="group relative flex items-center gap-4 p-4 rounded-2xl glass hover:border-violet/40 hover:bg-white/[0.05] transition-all"
              >
                <a
                  href={m.href}
                  target={m.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="absolute inset-0 rounded-2xl"
                  aria-label={m.label}
                />
                <div className="relative w-11 h-11 rounded-xl bg-gradient-to-br from-violet/25 to-cyan/10 border border-white/[0.08] flex items-center justify-center text-violet-light group-hover:text-cyan group-hover:scale-110 transition-all shrink-0">
                  <m.Icon size={18} />
                </div>
                <div className="relative flex-1 min-w-0">
                  <p className="text-[11px] uppercase tracking-[0.18em] text-zinc-500">{m.label}</p>
                  <p className="text-sm text-zinc-200 truncate mt-0.5">{m.value}</p>
                </div>
                {m.copy ? (
                  <button
                    type="button"
                    onClick={() => copy(m.copy!, m.label)}
                    aria-label={`Copy ${m.label}`}
                    className="relative z-10 w-9 h-9 rounded-lg glass flex items-center justify-center text-zinc-400 hover:text-white hover:border-cyan/50 transition-colors"
                  >
                    <AnimatePresence mode="wait" initial={false}>
                      {copied === m.label ? (
                        <motion.span key="ok" initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.5, opacity: 0 }}>
                          <Check size={14} className="text-emerald-400" />
                        </motion.span>
                      ) : (
                        <motion.span key="copy" initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.5, opacity: 0 }}>
                          <Copy size={14} />
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </button>
                ) : (
                  <ArrowUpRight size={16} className="relative text-zinc-600 group-hover:text-cyan group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all" />
                )}
              </motion.div>
            ))}

            <motion.a
              href={PROFILE.resumeUrl}
              download
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="btn-sweep flex items-center justify-center gap-2 w-full py-3.5 rounded-2xl text-sm font-medium text-white bg-gradient-to-r from-violet to-[#6d28d9] shadow-[0_15px_40px_-12px_rgba(139,92,246,0.9)]"
            >
              <Download size={16} /> Download resume (PDF)
            </motion.a>
          </motion.div>

          {/* form */}
          <motion.form
            onSubmit={submit}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, ease }}
            className="animated-border rounded-3xl"
          >
            <div className="relative glass-strong rounded-3xl p-6 md:p-8 space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <label className="block">
                  <span className="block text-[11px] uppercase tracking-[0.18em] text-zinc-500 mb-2">Name</span>
                  <input name="name" required maxLength={100} disabled={sending} placeholder="Your name" className={inputCls} />
                </label>
                <label className="block">
                  <span className="block text-[11px] uppercase tracking-[0.18em] text-zinc-500 mb-2">Email</span>
                  <input name="email" type="email" required maxLength={200} disabled={sending} placeholder="you@company.com" className={inputCls} />
                </label>
              </div>
              <label className="block">
                <span className="block text-[11px] uppercase tracking-[0.18em] text-zinc-500 mb-2">Subject</span>
                <input name="subject" required maxLength={150} disabled={sending} placeholder="ERP project · role · consulting" className={inputCls} />
              </label>
              <label className="block">
                <span className="block text-[11px] uppercase tracking-[0.18em] text-zinc-500 mb-2">Message</span>
                <textarea name="message" required maxLength={5000} rows={5} disabled={sending} placeholder="Tell me what you're building..." className={`${inputCls} resize-none`} />
              </label>

              {/* Honeypot: hidden from people, filled by bots */}
              <div className="absolute -left-[9999px] top-0 w-px h-px overflow-hidden" aria-hidden="true">
                <label>
                  Company
                  <input name="company" tabIndex={-1} autoComplete="off" />
                </label>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center gap-3 pt-1">
                <MagneticButton strength={0.2} className="sm:flex-1">
                  <button
                    type="submit"
                    disabled={sending}
                    className="btn-sweep w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl text-sm font-medium text-white bg-gradient-to-r from-violet via-[#7c3aed] to-cyan/80 shadow-[0_15px_40px_-12px_rgba(139,92,246,0.9)] disabled:cursor-wait"
                  >
                    <AnimatePresence mode="wait" initial={false}>
                      {status.state === "sending" ? (
                        <motion.span key="sending" initial={{ y: 8, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -8, opacity: 0 }} className="inline-flex items-center gap-2">
                          <LoaderCircle size={16} className="animate-spin" /> Sending…
                        </motion.span>
                      ) : status.state === "sent" ? (
                        <motion.span key="sent" initial={{ y: 8, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -8, opacity: 0 }} className="inline-flex items-center gap-2">
                          <Check size={16} /> Sent — I&apos;ll reply soon
                        </motion.span>
                      ) : status.state === "error" ? (
                        <motion.span key="retry" initial={{ y: 8, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -8, opacity: 0 }} className="inline-flex items-center gap-2">
                          <Send size={16} /> Try again
                        </motion.span>
                      ) : (
                        <motion.span key="send" initial={{ y: 8, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -8, opacity: 0 }} className="inline-flex items-center gap-2">
                          <Send size={16} /> Send message
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </button>
                </MagneticButton>

                <p aria-live="polite" className="text-[11px] leading-snug sm:max-w-[220px]">
                  {status.state === "error" ? (
                    <span className="inline-flex items-start gap-1.5 text-rose-300">
                      <TriangleAlert size={12} className="shrink-0 mt-0.5" />
                      <span>
                        {status.message}{" "}
                        <a href={`mailto:${PROFILE.email}`} className="underline underline-offset-2 hover:text-white">
                          Email me directly
                        </a>
                        .
                      </span>
                    </span>
                  ) : status.state === "sent" ? (
                    <span className="text-emerald-300">Delivered to my inbox. Thanks for reaching out.</span>
                  ) : (
                    <span className="text-zinc-500">Delivered straight to my inbox — no mail app needed. Your details are used only to reply.</span>
                  )}
                </p>
              </div>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
