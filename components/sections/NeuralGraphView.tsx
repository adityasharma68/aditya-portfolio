"use client";

import { useMemo, useRef, useState } from "react";
import {
  Briefcase,
  Cpu,
  ExternalLink,
  FolderGit2,
  GraduationCap,
  Minus,
  Plus,
  Search,
  Sparkles,
  Trophy,
  X,
} from "lucide-react";
import {
  profile,
  projects,
  experience,
  education,
  achievements,
} from "@/lib/data";

export type NeuralSelectedItem =
  | { kind: "project"; slug: string }
  | { kind: "experience"; company: string }
  | { kind: "education"; school: string }
  | { kind: "skill"; name: string }
  | null;

interface ProjectNodeConfig {
  slug: string;
  x: number; // percentage 0..1000 SVG coords
  y: number; // percentage 0..560 SVG coords
  boxClass: string;
  accent: "cyan" | "emerald" | "amber";
}

const PROJECT_LAYOUT: ProjectNodeConfig[] = [
  {
    slug: "taskflow",
    x: 245,
    y: 120,
    boxClass: "left-[8%] top-[10%] md:left-[12%] md:top-[12%]",
    accent: "cyan",
  },
  {
    slug: "student-management-system",
    x: 520,
    y: 78,
    boxClass: "left-[50%] top-[4%] -translate-x-1/2",
    accent: "amber",
  },
  {
    slug: "taxease",
    x: 765,
    y: 315,
    boxClass: "right-[5%] top-[46%] md:right-[8%]",
    accent: "emerald",
  },
  {
    slug: "lost-and-found",
    x: 295,
    y: 378,
    boxClass: "left-[17%] top-[57%] md:left-[18%]",
    accent: "cyan",
  },
];

const LEFT_SKILLS = [
  { name: "React.js", dx: -72, dy: -56 },
  { name: "Next.js", dx: 64, dy: -56 },
  { name: "Node.js", dx: -82, dy: 0 },
  { name: "Express.js", dx: 74, dy: 4 },
  { name: "TypeScript", dx: -64, dy: 56 },
  { name: "JWT & REST", dx: 68, dy: 56 },
];

const RIGHT_SKILLS = [
  { name: "PostgreSQL", dx: -70, dy: -56 },
  { name: "MongoDB", dx: 66, dy: -56 },
  { name: "MySQL", dx: -76, dy: 2 },
  { name: "Groq (Llama 3.1)", dx: 76, dy: 4 },
  { name: "Vercel & Render", dx: -54, dy: 58 },
  { name: "AWS Amplify", dx: 64, dy: 58 },
];

const TIMELINE_ITEMS = [
  {
    id: "edu-x",
    year: "2018–2020",
    title: "SPM DAV Public School",
    subtitle: "CBSE Class X",
    kind: "education" as const,
    refKey: "SPM DAV Public School",
    x: 110,
    active: false,
  },
  {
    id: "edu-xii",
    year: "2020–2022",
    title: "Silver Oak Public School",
    subtitle: "CBSE Class XII",
    kind: "education" as const,
    refKey: "Silver Oak Public School",
    x: 245,
    active: false,
  },
  {
    id: "edu-btech",
    year: "2022–2026",
    title: "Shobhit University",
    subtitle: "B.Tech CS · 2× Hackathon",
    kind: "education" as const,
    refKey: "Shobhit University, Gangoh",
    x: 425,
    active: false,
  },
  {
    id: "exp-cyber",
    year: "Dec 2025–May 2026",
    title: "Cyber Core Technologies",
    subtitle: "Full Stack Intern · Mohali",
    kind: "experience" as const,
    refKey: "Cyber Core Technologies",
    x: 645,
    active: false,
  },
  {
    id: "exp-buzy",
    year: "Jun 2026–Present",
    title: "Buzytech IT Solutions",
    subtitle: "Software Intern · Noida",
    kind: "experience" as const,
    refKey: "Buzytech IT Solutions Pvt. Ltd.",
    x: 855,
    active: true,
  },
];

const MIN_ZOOM = 0.75;
const MAX_ZOOM = 1.25;

export default function NeuralGraphView({
  initialSelected,
}: {
  initialSelected?: NeuralSelectedItem;
} = {}) {
  const [search, setSearch] = useState("");
  const [showConnections, setShowConnections] = useState(true);
  const [zoom, setZoom] = useState(1);
  const [isDraggingZoom, setIsDraggingZoom] = useState(false);
  const zoomTrackRef = useRef<HTMLDivElement>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [selected, setSelected] = useState<NeuralSelectedItem>(
    initialSelected ?? {
      kind: "project",
      slug: "taskflow",
    }
  );

  function updateZoomFromClientY(clientY: number) {
    const track = zoomTrackRef.current;
    if (!track) return;
    const rect = track.getBoundingClientRect();
    if (rect.height <= 0) return;
    const ratio = Math.max(0, Math.min(1, (clientY - rect.top) / rect.height));
    // Top of track = MAX_ZOOM, bottom = MIN_ZOOM
    const next = MAX_ZOOM - ratio * (MAX_ZOOM - MIN_ZOOM);
    setZoom(Number(next.toFixed(3)));
  }

  function handleZoomPointerDown(e: React.PointerEvent<HTMLDivElement>) {
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDraggingZoom(true);
    updateZoomFromClientY(e.clientY);
  }

  function handleZoomPointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (!isDraggingZoom) return;
    updateZoomFromClientY(e.clientY);
  }

  function handleZoomPointerUp(e: React.PointerEvent<HTMLDivElement>) {
    if (!isDraggingZoom) return;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    setIsDraggingZoom(false);
  }

  function handleZoomKeyDown(e: React.KeyboardEvent<HTMLDivElement>) {
    if (e.key === "ArrowUp" || e.key === "ArrowRight") {
      e.preventDefault();
      setZoom((z) => Math.min(MAX_ZOOM, +(z + 0.05).toFixed(2)));
    } else if (e.key === "ArrowDown" || e.key === "ArrowLeft") {
      e.preventDefault();
      setZoom((z) => Math.max(MIN_ZOOM, +(z - 0.05).toFixed(2)));
    }
  }

  const q = search.trim().toLowerCase();

  const matchesQuery = useMemo(() => {
    return (text: string) => {
      if (!q) return true;
      return text.toLowerCase().includes(q);
    };
  }, [q]);

  const selectedDetail = useMemo(() => {
    if (!selected) return null;
    if (selected.kind === "project") {
      const p = projects.find((item) => item.slug === selected.slug);
      if (!p) return null;
      return {
        badge: "PROJECT NODE",
        title: p.name,
        subtitle: p.tagline,
        description: p.description,
        bullets: p.points,
        tags: p.stack,
        link: p.link,
        linkLabel: p.linkLabel,
      };
    }
    if (selected.kind === "experience") {
      const e = experience.find((item) => item.company === selected.company);
      if (!e) return null;
      return {
        badge: e.current ? "ACTIVE EXPERIENCE" : "EXPERIENCE LOG",
        title: e.company,
        subtitle: `${e.role} · ${e.location} (${e.period})`,
        description: `Verified internship experience from ${e.period}.`,
        bullets: e.points,
        tags: [e.location, e.period],
        link: null,
        linkLabel: null,
      };
    }
    if (selected.kind === "education") {
      const ed = education.find((item) => item.school === selected.school);
      if (!ed) return null;
      const relatedAch =
        ed.school.includes("Shobhit")
          ? achievements.map((a) => `${a.title} — ${a.detail}`)
          : [];
      return {
        badge: "ACADEMIC NODE",
        title: ed.school,
        subtitle: `${ed.credential} (${ed.period})`,
        description: ed.detail ?? "Academic milestone.",
        bullets: relatedAch,
        tags: [ed.period, ed.credential],
        link: null,
        linkLabel: null,
      };
    }
    if (selected.kind === "skill") {
      const linkedProjects = projects
        .filter((p) =>
          p.stack.some((s) =>
            s.toLowerCase().includes(selected.name.toLowerCase().split(" ")[0])
          )
        )
        .map((p) => `Used in ${p.name} (${p.tagline})`);
      return {
        badge: "SKILL NODE",
        title: selected.name,
        subtitle: "Verified Technical Skill",
        description:
          "Connected across Aditya's production internships, full-stack projects, and hackathon builds.",
        bullets:
          linkedProjects.length > 0
            ? linkedProjects
            : ["Part of Aditya's core full-stack engineering toolkit."],
        tags: ["Neural Link Active"],
        link: null,
        linkLabel: null,
      };
    }
    return null;
  }, [selected]);

  // Center core coordinates in 1000x560 SVG space
  const CORE_X = 500;
  const CORE_Y = 250;
  const LEFT_HUB_X = 148;
  const LEFT_HUB_Y = 215;
  const RIGHT_HUB_X = 835;
  const RIGHT_HUB_Y = 175;

  return (
    <div className="space-y-4">
      {/* Top Toolbar matching mockup */}
      <div className="hud-panel flex flex-wrap items-center justify-between gap-3 rounded-lg px-4 py-3">
        <div className="flex items-center gap-2.5">
          <Sparkles size={15} className="text-cyan-300" />
          <span className="font-mono text-xs font-semibold tracking-wider text-cyan-200">
            NEURAL GRAPH & TIMELINE HYBRID
          </span>
          <span className="hidden rounded border border-cyan-400/25 bg-cyan-400/10 px-2 py-0.5 font-mono text-[10px] text-cyan-300 sm:inline-block">
            INTERACTIVE RESUME MAP
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Search */}
          <div className="relative">
            <Search
              size={13}
              className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-muted"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search nodes..."
              className="w-44 rounded-md border border-cyan-400/25 bg-[#07121c] py-1.5 pl-8 pr-7 font-mono text-xs text-text placeholder:text-muted/70 focus:border-cyan-400 focus:outline-none sm:w-52"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                aria-label="Clear search"
                className="absolute right-2 top-1/2 -translate-y-1/2 text-muted hover:text-text"
              >
                <X size={12} />
              </button>
            )}
          </div>

          {/* Neural connections toggle */}
          <button
            type="button"
            onClick={() => setShowConnections((v) => !v)}
            className="flex items-center gap-2 rounded-md border border-cyan-400/25 bg-[#07121c] px-3 py-1.5 font-mono text-[11px] text-text"
          >
            <span className="text-muted">Neural connections</span>
            <span
              className={`relative inline-flex h-4 w-7 items-center rounded-full transition-colors ${
                showConnections ? "bg-cyan-400" : "bg-slate-700"
              }`}
            >
              <span
                className={`inline-block h-3 w-3 transform rounded-full bg-ink transition-transform ${
                  showConnections ? "translate-x-3.5" : "translate-x-0.5"
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {/* Main Graph Canvas (Desktop interactive SVG + positioned nodes) */}
      <div className="hud-panel relative overflow-hidden rounded-xl">
        {/* Left Zoom Slider (matches mockup — supports drag, click, +/-, and arrow keys) */}
        <div className="absolute left-3 top-1/2 z-20 hidden -translate-y-1/2 flex-col items-center gap-2 rounded-full border border-cyan-400/25 bg-[#07121c]/95 px-1.5 py-2.5 shadow-[0_0_16px_rgba(34,211,238,0.12)] md:flex">
          <button
            type="button"
            onClick={() =>
              setZoom((z) => Math.min(MAX_ZOOM, +(z + 0.06).toFixed(2)))
            }
            aria-label="Zoom in"
            className="cursor-pointer rounded p-0.5 text-cyan-300 transition-colors hover:bg-cyan-400/15 hover:text-white"
          >
            <Plus size={12} />
          </button>

          <div
            ref={zoomTrackRef}
            role="slider"
            tabIndex={0}
            aria-label="Neural graph zoom"
            aria-valuemin={Math.round(MIN_ZOOM * 100)}
            aria-valuemax={Math.round(MAX_ZOOM * 100)}
            aria-valuenow={Math.round(zoom * 100)}
            title={`${Math.round(zoom * 100)}%`}
            onPointerDown={handleZoomPointerDown}
            onPointerMove={handleZoomPointerMove}
            onPointerUp={handleZoomPointerUp}
            onPointerCancel={handleZoomPointerUp}
            onKeyDown={handleZoomKeyDown}
            className="relative flex h-28 w-5 cursor-pointer touch-none items-center justify-center select-none"
          >
            <div className="relative h-full w-1 rounded-full bg-cyan-950">
              <div
                className="absolute bottom-0 left-0 right-0 rounded-full bg-cyan-400/45"
                style={{
                  height: `${Math.max(
                    0,
                    Math.min(100, ((zoom - MIN_ZOOM) / (MAX_ZOOM - MIN_ZOOM)) * 100)
                  )}%`,
                }}
              />
              <div
                className={`absolute left-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-full border border-cyan-200 bg-cyan-400 shadow-[0_0_10px_#22d3ee] transition-transform ${
                  isDraggingZoom ? "scale-125" : "hover:scale-110"
                }`}
                style={{
                  top: `${Math.max(
                    0,
                    Math.min(100, ((MAX_ZOOM - zoom) / (MAX_ZOOM - MIN_ZOOM)) * 100)
                  )}%`,
                }}
              />
            </div>
          </div>

          <button
            type="button"
            onClick={() =>
              setZoom((z) => Math.max(MIN_ZOOM, +(z - 0.06).toFixed(2)))
            }
            aria-label="Zoom out"
            className="cursor-pointer rounded p-0.5 text-cyan-300 transition-colors hover:bg-cyan-400/15 hover:text-white"
          >
            <Minus size={12} />
          </button>

          <span className="font-mono text-[9px] text-cyan-300/80">
            {Math.round(zoom * 100)}%
          </span>
        </div>

        {/* Desktop Interactive Neural Canvas */}
        <div className="hidden overflow-hidden md:block">
          <div
            className={`relative mx-auto h-[500px] w-full max-w-[1260px] origin-center xl:h-[535px] ${
              isDraggingZoom ? "" : "transition-transform duration-150"
            }`}
            style={{ transform: `scale(${zoom})` }}
          >
            {/* SVG Neural Connections Layer */}
            <svg
              viewBox="0 0 1000 560"
              className="pointer-events-none absolute inset-0 h-full w-full"
              preserveAspectRatio="none"
            >
              <defs>
                <radialGradient id="coreOrb" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#fef08a" stopOpacity="1" />
                  <stop offset="30%" stopColor="#f59e0b" stopOpacity="0.85" />
                  <stop offset="65%" stopColor="#22d3ee" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="#22d3ee" stopOpacity="0" />
                </radialGradient>
                <filter id="glowCyan" x="-30%" y="-30%" width="160%" height="160%">
                  <feGaussianBlur stdDeviation="2.5" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {showConnections && (
                <g filter="url(#glowCyan)">
                  {/* Core -> Project nodes */}
                  {PROJECT_LAYOUT.map((p) => {
                    const isHot =
                      hoveredId === p.slug ||
                      (selected?.kind === "project" && selected.slug === p.slug);
                    const cx1 = (CORE_X + p.x) / 2;
                    return (
                      <path
                        key={p.slug}
                        d={`M ${CORE_X} ${CORE_Y} C ${cx1} ${CORE_Y}, ${cx1} ${p.y}, ${p.x} ${p.y}`}
                        fill="none"
                        stroke={isHot ? "#f59e0b" : "#38bdf8"}
                        strokeOpacity={isHot ? 0.95 : 0.45}
                        strokeWidth={isHot ? 2.2 : 1.4}
                      />
                    );
                  })}

                  {/* Core -> Left Skill Hub */}
                  <path
                    d={`M ${CORE_X} ${CORE_Y} C 360 ${CORE_Y}, 290 ${LEFT_HUB_Y}, ${LEFT_HUB_X} ${LEFT_HUB_Y}`}
                    fill="none"
                    stroke="#22d3ee"
                    strokeOpacity="0.55"
                    strokeWidth="1.6"
                  />
                  {/* Left Hub -> Left Skills */}
                  {LEFT_SKILLS.map((sk) => (
                    <line
                      key={sk.name}
                      x1={LEFT_HUB_X}
                      y1={LEFT_HUB_Y}
                      x2={LEFT_HUB_X + sk.dx}
                      y2={LEFT_HUB_Y + sk.dy}
                      stroke="#22d3ee"
                      strokeOpacity="0.35"
                      strokeWidth="1.1"
                    />
                  ))}

                  {/* Core -> Right Skill Hub */}
                  <path
                    d={`M ${CORE_X} ${CORE_Y} C 640 ${CORE_Y}, 710 ${RIGHT_HUB_Y}, ${RIGHT_HUB_X} ${RIGHT_HUB_Y}`}
                    fill="none"
                    stroke="#22d3ee"
                    strokeOpacity="0.55"
                    strokeWidth="1.6"
                  />
                  {/* Right Hub -> Right Skills */}
                  {RIGHT_SKILLS.map((sk) => (
                    <line
                      key={sk.name}
                      x1={RIGHT_HUB_X}
                      y1={RIGHT_HUB_Y}
                      x2={RIGHT_HUB_X + sk.dx}
                      y2={RIGHT_HUB_Y + sk.dy}
                      stroke="#22d3ee"
                      strokeOpacity="0.35"
                      strokeWidth="1.1"
                    />
                  ))}

                  {/* Core -> Career Timeline Milestones */}
                  {TIMELINE_ITEMS.map((item) => {
                    const isHot =
                      hoveredId === item.id ||
                      (selected?.kind === "experience" &&
                        item.kind === "experience" &&
                        selected.company === item.refKey) ||
                      (selected?.kind === "education" &&
                        item.kind === "education" &&
                        selected.school === item.refKey);
                    return (
                      <path
                        key={item.id}
                        d={`M ${CORE_X} ${CORE_Y + 32} C ${CORE_X} 375, ${item.x} 395, ${item.x} 486`}
                        fill="none"
                        stroke={isHot || item.active ? "#22d3ee" : "#38bdf8"}
                        strokeOpacity={isHot ? 0.9 : item.active ? 0.6 : 0.3}
                        strokeWidth={isHot ? 2 : 1.3}
                      />
                    );
                  })}

                  {/* Horizontal Timeline Backbone */}
                  <line
                    x1="80"
                    y1="486"
                    x2="920"
                    y2="486"
                    stroke="#22d3ee"
                    strokeOpacity="0.5"
                    strokeWidth="2"
                  />
                </g>
              )}

              {/* Central Core Orb */}
              <circle cx={CORE_X} cy={CORE_Y} r="44" fill="url(#coreOrb)" />
              <circle
                cx={CORE_X}
                cy={CORE_Y}
                r="26"
                fill="none"
                stroke="#67e8f9"
                strokeOpacity="0.5"
                strokeDasharray="3 4"
              />

              {/* Skill Hub Nodes */}
              <circle
                cx={LEFT_HUB_X}
                cy={LEFT_HUB_Y}
                r="6"
                fill="#67e8f9"
                filter="url(#glowCyan)"
              />
              <circle
                cx={RIGHT_HUB_X}
                cy={RIGHT_HUB_Y}
                r="6"
                fill="#67e8f9"
                filter="url(#glowCyan)"
              />
            </svg>

            {/* Central Identity Pill */}
            <div className="pointer-events-none absolute left-1/2 top-[52%] z-10 -translate-x-1/2 text-center">
              <div className="rounded-md border border-cyan-400/45 bg-[#081523]/95 px-4 py-1.5 shadow-[0_0_20px_rgba(34,211,238,0.2)]">
                <p className="font-display text-xs font-bold tracking-[0.14em] text-text uppercase">
                  {profile.name}
                </p>
                <p className="font-mono text-[9.5px] tracking-widest text-cyan-300">
                  {profile.role.toUpperCase()}
                </p>
              </div>
            </div>

            {/* Project Floating Cards */}
            {PROJECT_LAYOUT.map((cfg) => {
              const proj = projects.find((p) => p.slug === cfg.slug);
              if (!proj) return null;
              const isSelected =
                selected?.kind === "project" && selected.slug === proj.slug;
              const isDimmed =
                q.length > 0 &&
                !matchesQuery(`${proj.name} ${proj.tagline} ${proj.stack.join(" ")}`);

              return (
                <button
                  key={proj.slug}
                  type="button"
                  onMouseEnter={() => setHoveredId(proj.slug)}
                  onMouseLeave={() => setHoveredId(null)}
                  onClick={() => setSelected({ kind: "project", slug: proj.slug })}
                  className={`absolute z-10 w-52 rounded-lg border p-3 text-left transition-all ${cfg.boxClass} ${
                    isSelected
                      ? "border-amber-400 bg-[#0d1f31]/95 shadow-[0_0_22px_rgba(245,158,11,0.28)]"
                      : "border-cyan-400/35 bg-[#0a1826]/90 hover:border-cyan-300"
                  } ${isDimmed ? "opacity-25" : "opacity-100"}`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-display text-xs font-semibold text-text">
                        {proj.name}
                      </p>
                      <p className="font-mono text-[10px] text-muted line-clamp-1">
                        {proj.tagline}
                      </p>
                    </div>
                    <FolderGit2 size={14} className="shrink-0 text-cyan-300" />
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1">
                    {proj.stack.slice(0, 3).map((s) => (
                      <span
                        key={s}
                        className="rounded border border-cyan-400/25 bg-cyan-500/10 px-1.5 py-0.5 font-mono text-[9px] text-cyan-200"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </button>
              );
            })}

            {/* Left Skill Cluster Nodes */}
            {LEFT_SKILLS.map((sk) => {
              const leftPct = ((LEFT_HUB_X + sk.dx) / 1000) * 100;
              const topPct = ((LEFT_HUB_Y + sk.dy) / 560) * 100;
              const isDimmed = q.length > 0 && !matchesQuery(sk.name);
              const isSelected =
                selected?.kind === "skill" && selected.name === sk.name;
              return (
                <button
                  key={sk.name}
                  type="button"
                  onClick={() => setSelected({ kind: "skill", name: sk.name })}
                  style={{ left: `${leftPct}%`, top: `${topPct}%` }}
                  className={`absolute z-10 -translate-x-1/2 -translate-y-1/2 rounded-full border px-2.5 py-0.5 font-mono text-[10px] transition-all ${
                    isSelected
                      ? "border-amber-400 bg-amber-500/20 text-amber-200"
                      : "border-cyan-400/35 bg-[#07131f]/95 text-cyan-200 hover:border-cyan-300"
                  } ${isDimmed ? "opacity-25" : "opacity-100"}`}
                >
                  {sk.name}
                </button>
              );
            })}

            {/* Right Skill Cluster Nodes */}
            {RIGHT_SKILLS.map((sk) => {
              const leftPct = ((RIGHT_HUB_X + sk.dx) / 1000) * 100;
              const topPct = ((RIGHT_HUB_Y + sk.dy) / 560) * 100;
              const isDimmed = q.length > 0 && !matchesQuery(sk.name);
              const isSelected =
                selected?.kind === "skill" && selected.name === sk.name;
              return (
                <button
                  key={sk.name}
                  type="button"
                  onClick={() => setSelected({ kind: "skill", name: sk.name })}
                  style={{ left: `${leftPct}%`, top: `${topPct}%` }}
                  className={`absolute z-10 -translate-x-1/2 -translate-y-1/2 rounded-full border px-2.5 py-0.5 font-mono text-[10px] transition-all ${
                    isSelected
                      ? "border-amber-400 bg-amber-500/20 text-amber-200"
                      : "border-emerald-400/35 bg-[#07131f]/95 text-emerald-200 hover:border-cyan-300"
                  } ${isDimmed ? "opacity-25" : "opacity-100"}`}
                >
                  {sk.name}
                </button>
              );
            })}

            {/* Bottom Chronological Career Timeline Nodes */}
            {TIMELINE_ITEMS.map((item) => {
              const leftPct = (item.x / 1000) * 100;
              const isSelected =
                (selected?.kind === "experience" &&
                  item.kind === "experience" &&
                  selected.company === item.refKey) ||
                (selected?.kind === "education" &&
                  item.kind === "education" &&
                  selected.school === item.refKey);
              const isDimmed =
                q.length > 0 &&
                !matchesQuery(`${item.year} ${item.title} ${item.subtitle}`);

              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setHoveredId(item.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  onClick={() =>
                    setSelected(
                      item.kind === "experience"
                        ? { kind: "experience", company: item.refKey }
                        : { kind: "education", school: item.refKey }
                    )
                  }
                  style={{ left: `${leftPct}%`, top: "86.8%" }}
                  className={`absolute z-10 -translate-x-1/2 -translate-y-1/2 text-center transition-all ${
                    isDimmed ? "opacity-25" : "opacity-100"
                  }`}
                >
                  <span
                    className={`inline-block rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold ${
                      isSelected
                        ? "border-amber-400 bg-amber-500/20 text-amber-200 shadow-[0_0_12px_rgba(245,158,11,0.4)]"
                        : item.active
                        ? "border-cyan-300 bg-cyan-500/20 text-cyan-200 shadow-[0_0_12px_rgba(34,211,238,0.4)]"
                        : "border-cyan-400/45 bg-[#081523] text-cyan-200 hover:border-cyan-300"
                    }`}
                  >
                    {item.year}
                  </span>
                  <div className="mt-1.5 whitespace-nowrap">
                    <p className="font-display text-[11px] font-semibold text-text">
                      {item.title}
                    </p>
                    <p className="font-mono text-[9.5px] text-muted">
                      {item.subtitle}
                    </p>
                  </div>
                </button>
              );
            })}

            <div className="pointer-events-none absolute bottom-2 right-5 font-mono text-[10px] text-muted">
              Chronological Career Timeline ›
            </div>
          </div>
        </div>

        {/* Mobile Fallback View */}
        <div className="space-y-4 p-4 md:hidden">
          <p className="font-mono text-[11px] text-cyan-300">
            Tap any project or timeline milestone to inspect details:
          </p>
          <div className="grid grid-cols-1 gap-2.5">
            {projects.map((proj) => (
              <button
                key={proj.slug}
                type="button"
                onClick={() => setSelected({ kind: "project", slug: proj.slug })}
                className={`rounded-lg border p-3 text-left ${
                  selected?.kind === "project" && selected.slug === proj.slug
                    ? "border-amber-400 bg-amber-500/10"
                    : "border-cyan-400/25 bg-[#08131e]"
                }`}
              >
                <p className="font-display text-sm font-semibold text-text">
                  {proj.name}
                </p>
                <p className="font-mono text-[11px] text-muted">{proj.tagline}</p>
              </button>
            ))}
          </div>
          <div className="space-y-2 border-t border-cyan-400/15 pt-3">
            {TIMELINE_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() =>
                  setSelected(
                    item.kind === "experience"
                      ? { kind: "experience", company: item.refKey }
                      : { kind: "education", school: item.refKey }
                  )
                }
                className="flex w-full items-center justify-between rounded border border-cyan-400/20 bg-[#08131e] px-3 py-2 text-left"
              >
                <div>
                  <p className="font-display text-xs font-semibold text-text">
                    {item.title}
                  </p>
                  <p className="font-mono text-[10px] text-muted">{item.subtitle}</p>
                </div>
                <span className="font-mono text-[10px] text-cyan-300">
                  {item.year}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Selected Node Inspector */}
      {selectedDetail && (
        <div className="hud-panel rounded-xl p-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded border border-amber-400/40 bg-amber-500/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-amber-300">
                {selected?.kind === "experience" ? (
                  <Briefcase size={11} />
                ) : selected?.kind === "education" ? (
                  <GraduationCap size={11} />
                ) : selected?.kind === "skill" ? (
                  <Cpu size={11} />
                ) : (
                  <Trophy size={11} />
                )}
                {selectedDetail.badge}
              </span>
              <h3 className="mt-2 font-display text-lg font-semibold text-text">
                {selectedDetail.title}
              </h3>
              <p className="font-mono text-xs text-cyan-300">
                {selectedDetail.subtitle}
              </p>
            </div>

            {selectedDetail.link && (
              <a
                href={selectedDetail.link}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded border border-cyan-400/50 bg-cyan-500/15 px-3 py-1.5 font-mono text-xs text-cyan-200 hover:bg-cyan-500/25"
              >
                {selectedDetail.linkLabel ?? "Live Demo"}
                <ExternalLink size={12} />
              </a>
            )}
          </div>

          <p className="mt-3 text-sm leading-relaxed text-text/85">
            {selectedDetail.description}
          </p>

          {selectedDetail.bullets.length > 0 && (
            <ul className="mt-3 space-y-1.5 text-[13px] leading-relaxed text-muted">
              {selectedDetail.bullets.map((b, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          )}

          <div className="mt-4 flex flex-wrap gap-1.5">
            {selectedDetail.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-cyan-400/30 bg-cyan-500/10 px-2.5 py-0.5 font-mono text-[10.5px] text-cyan-200"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
