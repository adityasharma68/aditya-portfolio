"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { experience } from "@/lib/data";
import type { NeuralSelectedItem } from "./NeuralGraphView";

export default function ExperiencePanel({
  onInspectNeural,
}: {
  onInspectNeural?: (item: NeuralSelectedItem) => void;
}) {
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-mono text-[11px] text-cyan-200/80">
          Verified internships &amp; production engineering roles
        </p>
        {onInspectNeural ? (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onInspectNeural({
                kind: "experience",
                company: experience[0].company,
              });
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

      {experience.map((item, idx) => (
        <div
          key={item.company}
          className={idx > 0 ? "border-t border-cyan-400/15 pt-5" : ""}
        >
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <h3 className="font-display text-base font-semibold text-text">
                {item.company}{" "}
                <span className="font-mono text-xs font-normal text-muted">
                  · {item.location}
                </span>
              </h3>
              <p className="mt-0.5 text-sm text-cyan-300">{item.role}</p>
            </div>
            <div className="flex items-center gap-2">
              <span
                className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold ${
                  item.current
                    ? "border-amber-400/70 bg-amber-500/15 text-amber-300"
                    : "border-cyan-400/40 bg-cyan-500/10 text-cyan-200"
                }`}
              >
                {item.current ? "ACTIVE LOG" : "VERIFIED"}
              </span>
              {onInspectNeural && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onInspectNeural({
                      kind: "experience",
                      company: item.company,
                    });
                  }}
                  className="inline-flex cursor-pointer items-center gap-1 rounded border border-cyan-400/30 bg-[#07121c] px-2 py-0.5 font-mono text-[10px] text-cyan-200 hover:border-cyan-300"
                >
                  Map
                  <ArrowUpRight size={10} />
                </button>
              )}
            </div>
          </div>

          <div className="mt-3 flex items-center gap-3 font-mono text-[11px] text-muted">
            <span className="text-cyan-300/80">Timeline</span>
            <span className="h-2 w-2 rounded-full bg-cyan-400" />
            <span className="h-px flex-1 bg-gradient-to-r from-cyan-400/70 via-cyan-400/30 to-cyan-400/70" />
            <span className="h-2 w-2 rounded-full bg-cyan-400" />
            <span className="text-text/90">{item.period}</span>
          </div>

          <ul className="mt-3 space-y-1.5 text-[13px] leading-relaxed text-muted">
            {item.points.map((pt, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                <span>{pt}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
