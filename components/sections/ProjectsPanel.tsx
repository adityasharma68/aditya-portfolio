"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  FolderGit2,
  Network,
} from "lucide-react";
import { projects } from "@/lib/data";
import type { NeuralSelectedItem } from "./NeuralGraphView";

const PILL_TONES = [
  "border-cyan-400/40 bg-cyan-500/10 text-cyan-200",
  "border-emerald-400/40 bg-emerald-500/10 text-emerald-200",
  "border-amber-400/45 bg-amber-500/10 text-amber-200",
];

export default function ProjectsPanel({
  onInspectNeural,
}: {
  onInspectNeural?: (item: NeuralSelectedItem) => void;
}) {
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-mono text-[11px] text-cyan-200/80">
          Full-stack applications &amp; hackathon-winning builds
        </p>
        {onInspectNeural ? (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onInspectNeural({ kind: "project", slug: "taskflow" });
            }}
            className="inline-flex cursor-pointer items-center gap-1 rounded border border-cyan-400/45 bg-cyan-500/15 px-2.5 py-1 font-mono text-[10.5px] text-cyan-100 hover:bg-cyan-500/25"
          >
            INSPECT NEURAL MAP
            <ArrowUpRight size={12} />
          </button>
        ) : (
          <Link
            href="/neural-graph"
            className="inline-flex items-center gap-1 rounded border border-cyan-400/45 bg-cyan-500/15 px-2.5 py-1 font-mono text-[10.5px] text-cyan-100 hover:bg-cyan-500/25"
          >
            INSPECT NEURAL MAP
            <ArrowUpRight size={12} />
          </Link>
        )}
      </div>

      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
        {projects.map((proj) => (
          <article
            key={proj.slug}
            className="flex flex-col justify-between rounded-lg border border-cyan-400/30 bg-[#071523]/85 p-3.5 transition-colors hover:border-cyan-300/60"
          >
            <div>
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="font-display text-sm font-semibold text-text">
                    {proj.name}
                  </h3>
                  <p className="font-mono text-[10.5px] text-cyan-300/90">
                    {proj.tagline}
                  </p>
                </div>
                <span className="rounded border border-cyan-400/25 bg-cyan-400/10 p-1 text-cyan-300">
                  {proj.link ? (
                    <Network size={13} />
                  ) : (
                    <FolderGit2 size={13} />
                  )}
                </span>
              </div>

              <p className="mt-2 text-xs leading-relaxed text-text/85">
                {proj.description}
              </p>

              <div className="mt-2.5 flex flex-wrap gap-1">
                {proj.stack.map((tech, idx) => (
                  <span
                    key={tech}
                    className={`rounded-full border px-2 py-0.5 font-mono text-[9.5px] ${
                      PILL_TONES[idx % PILL_TONES.length]
                    }`}
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <ul className="mt-2.5 space-y-1 border-t border-cyan-400/15 pt-2 text-[11.5px] leading-relaxed text-muted">
                {proj.points.map((pt, i) => (
                  <li key={i} className="flex items-start gap-1.5">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-amber-400" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-cyan-400/15 pt-2.5">
              <span className="inline-flex items-center gap-1 rounded border border-emerald-400/40 bg-emerald-500/15 px-2 py-0.5 font-mono text-[9.5px] font-semibold text-emerald-300">
                <CheckCircle2 size={10} />
                FUNCTIONAL
              </span>
              <div className="flex flex-wrap items-center gap-2">
                {proj.link && (
                  <a
                    href={proj.link}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-1 font-mono text-[10.5px] text-amber-300 hover:underline"
                  >
                    Live
                    <ExternalLink size={10} />
                  </a>
                )}
                <Link
                  href={`/projects/${proj.slug}`}
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex items-center gap-1 rounded border border-cyan-400/40 bg-cyan-500/10 px-2 py-0.5 font-mono text-[10px] text-cyan-200 hover:bg-cyan-500/20"
                >
                  Details
                  <ArrowUpRight size={10} />
                </Link>
                {onInspectNeural && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onInspectNeural({ kind: "project", slug: proj.slug });
                    }}
                    className="inline-flex cursor-pointer items-center gap-1 rounded border border-cyan-400/30 bg-[#07121c] px-2 py-0.5 font-mono text-[10px] text-cyan-200 hover:border-cyan-300"
                  >
                    Map
                    <ArrowUpRight size={10} />
                  </button>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
