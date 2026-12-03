import { Download, Github, Linkedin, Mail } from "lucide-react";
import { profile } from "@/lib/data";

export default function LeftProfileSidebar() {
  return (
    <aside className="flex w-full flex-col justify-between border-b border-cyan-400/15 px-5 py-6 lg:sticky lg:top-0 lg:h-screen lg:overflow-y-auto lg:border-b-0 lg:border-r lg:px-6 lg:py-7">
      <div className="flex w-full flex-1 flex-col items-center justify-center">
        {/* Top Name & Role Header */}
        <div className="w-full text-center">
          <h1 className="font-display text-3xl font-bold tracking-[0.1em] text-cyan-200 uppercase drop-shadow-[0_0_12px_rgba(34,211,238,0.35)]">
            {profile.name}
          </h1>
          <p className="mt-1 font-mono text-[11px] font-semibold tracking-[0.14em] text-amber-300">
            {profile.role.toUpperCase()} // B.TECH CS
          </p>
          <p className="mt-1.5 text-xs leading-relaxed text-muted">
            {profile.tagline}
          </p>
        </div>

        {/* Personal Profile Frame with Futuristic Corner Brackets */}
        <div className="relative mt-6 flex flex-col items-center">
          <div className="relative flex h-56 w-56 items-end justify-center sm:h-60 sm:w-60">
            <span className="pointer-events-none absolute -left-1.5 -top-1.5 h-5 w-5 border-l-2 border-t-2 border-cyan-400 shadow-[0_0_8px_#22d3ee]" />
            <span className="pointer-events-none absolute -right-1.5 -top-1.5 h-5 w-5 border-r-2 border-t-2 border-cyan-400 shadow-[0_0_8px_#22d3ee]" />
            <span className="pointer-events-none absolute -bottom-1.5 -left-1.5 h-5 w-5 border-b-2 border-l-2 border-cyan-400 shadow-[0_0_8px_#22d3ee]" />
            <span className="pointer-events-none absolute -bottom-1.5 -right-1.5 h-5 w-5 border-b-2 border-r-2 border-cyan-400 shadow-[0_0_8px_#22d3ee]" />

            <div className="relative flex h-full w-full items-end justify-center overflow-hidden rounded-xl border border-cyan-400/50 bg-[radial-gradient(circle_at_50%_38%,rgba(34,211,238,0.2),#06121e_72%)] pt-2 shadow-[inset_0_0_24px_rgba(34,211,238,0.2)]">
              <img
                src="/ai-avatar/Aditya_avatar_card.png"
                alt={`${profile.name} profile portrait`}
                className="h-full w-full object-cover object-top"
              />
            </div>
          </div>

          <div className="-mt-3 z-10 inline-flex items-center gap-2 rounded-md border border-cyan-400/60 bg-[#071420] px-3.5 py-1 shadow-[0_0_16px_rgba(34,211,238,0.22)]">
            <span className="font-mono text-[10.5px] font-semibold tracking-wider text-text">
              ADITYA <span className="text-cyan-400">/</span> DEVELOPER
            </span>
            <span className="inline-flex items-center gap-1 rounded border border-emerald-400/40 bg-emerald-500/15 px-1.5 py-0.5 font-mono text-[9px] text-emerald-300">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
              ONLINE
            </span>
          </div>
        </div>

        {/* EXPORT RESUME (.PDF) Button */}
        <div className="mt-6 flex w-full items-center justify-center gap-2">
          <span
            className="hud-hazard-stripes h-10 w-3.5 rounded-sm border border-amber-400/50"
            aria-hidden="true"
          />
          <a
            href={profile.resumeFile}
            download
            className="hud-glow-cyan inline-flex flex-1 items-center justify-center gap-2 rounded border border-amber-400/70 bg-gradient-to-r from-amber-500/20 via-cyan-500/15 to-amber-500/20 px-4 py-2.5 font-mono text-xs font-semibold tracking-[0.12em] text-amber-100 transition-all hover:brightness-110"
          >
            <Download size={14} className="text-amber-300" />
            EXPORT RESUME (.PDF)
          </a>
          <span
            className="hud-hazard-stripes h-10 w-3.5 rounded-sm border border-amber-400/50"
            aria-hidden="true"
          />
        </div>

        {/* Profile Contact & Links */}
        <div className="mt-4 w-full rounded-md border border-cyan-400/20 bg-[#07121c]/80 p-3">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-muted">
            <span className="truncate">{profile.email}</span>
            <span>{profile.phone}</span>
          </div>
          <div className="mt-2.5 flex items-center justify-center gap-2">
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded border border-cyan-400/25 bg-panel/80 px-2.5 py-1.5 font-mono text-[11px] text-cyan-200 hover:border-cyan-400/70"
            >
              <Github size={12} />
              GitHub
            </a>
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded border border-cyan-400/25 bg-panel/80 px-2.5 py-1.5 font-mono text-[11px] text-cyan-200 hover:border-cyan-400/70"
            >
              <Linkedin size={12} />
              LinkedIn
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded border border-cyan-400/25 bg-panel/80 px-2.5 py-1.5 font-mono text-[11px] text-cyan-200 hover:border-cyan-400/70"
            >
              <Mail size={12} />
              Email
            </a>
          </div>
        </div>
      </div>

      <p className="mt-4 hidden text-center font-mono text-[10px] tracking-[0.14em] text-muted/60 lg:block">
        {profile.availability.toUpperCase()}
      </p>
    </aside>
  );
}
