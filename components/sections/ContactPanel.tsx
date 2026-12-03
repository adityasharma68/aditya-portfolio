"use client";

import { useState } from "react";
import { Check, Copy, Github, Linkedin, Mail, Phone, Send } from "lucide-react";
import { profile } from "@/lib/data";

export default function ContactPanel({
  showComposer = false,
}: {
  showComposer?: boolean;
}) {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  }

  function handleCompose(e: React.FormEvent) {
    e.preventDefault();
    const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(
      subject || "Portfolio Inquiry"
    )}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
  }

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-lg border border-cyan-400/25 bg-[#071523]/85 p-4">
          <p className="font-mono text-[10px] uppercase tracking-wider text-cyan-300">
            Direct Email
          </p>
          <p className="mt-1.5 flex items-center gap-2 font-mono text-sm text-text">
            <Mail size={14} className="text-cyan-300" />
            {profile.email}
          </p>
          <div className="mt-3 flex gap-2">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                copyEmail();
              }}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded border border-cyan-400/40 bg-cyan-500/10 px-3 py-1.5 font-mono text-xs text-cyan-200 hover:bg-cyan-500/20"
            >
              {copiedEmail ? <Check size={12} /> : <Copy size={12} />}
              {copiedEmail ? "Copied" : "Copy email"}
            </button>
            <a
              href={`mailto:${profile.email}`}
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-1.5 rounded border border-amber-400/50 bg-amber-500/15 px-3 py-1.5 font-mono text-xs text-amber-200 hover:bg-amber-500/25"
            >
              Send email
            </a>
          </div>
        </div>

        <div className="rounded-lg border border-cyan-400/25 bg-[#071523]/85 p-4">
          <p className="font-mono text-[10px] uppercase tracking-wider text-cyan-300">
            Phone &amp; Socials
          </p>
          <p className="mt-1.5 flex items-center gap-2 font-mono text-sm text-text">
            <Phone size={14} className="text-cyan-300" />
            {profile.phone}
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-1.5 rounded border border-cyan-400/30 bg-panel px-3 py-1.5 font-mono text-xs text-cyan-200 hover:border-cyan-300"
            >
              <Linkedin size={12} />
              {profile.linkedin}
            </a>
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-1.5 rounded border border-cyan-400/30 bg-panel px-3 py-1.5 font-mono text-xs text-cyan-200 hover:border-cyan-300"
            >
              <Github size={12} />
              {profile.github}
            </a>
          </div>
        </div>
      </div>

      {showComposer && (
        <form
          onSubmit={handleCompose}
          className="rounded-lg border border-cyan-400/25 bg-[#071523]/85 p-4 space-y-3"
        >
          <p className="font-mono text-[10.5px] uppercase tracking-wider text-cyan-300">
            Quick Message Uplink
          </p>
          <input
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="Subject (e.g. Full-Stack Developer Role)"
            className="w-full rounded-md border border-cyan-400/25 bg-[#06101a] px-3 py-2 font-mono text-xs text-text placeholder:text-muted/70 focus:border-cyan-400 focus:outline-none"
          />
          <textarea
            rows={4}
            value={body}
            onChange={(e) => setBody(e.target.value)}
            placeholder="Write your message to Aditya..."
            className="w-full rounded-md border border-cyan-400/25 bg-[#06101a] px-3 py-2 font-mono text-xs text-text placeholder:text-muted/70 focus:border-cyan-400 focus:outline-none"
          />
          <button
            type="submit"
            className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-cyan-400/60 bg-cyan-500/20 px-4 py-2 font-mono text-xs font-semibold text-cyan-100 hover:bg-cyan-500/30"
          >
            <Send size={13} />
            Open in Mail Client
          </button>
        </form>
      )}
    </div>
  );
}
