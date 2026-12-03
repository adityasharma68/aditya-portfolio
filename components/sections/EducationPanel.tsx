"use client";

import { GraduationCap, Trophy } from "lucide-react";
import { achievements, education } from "@/lib/data";

export default function EducationPanel() {
  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
      <div>
        <h3 className="mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-cyan-300">
          <GraduationCap size={14} />
          Education
        </h3>
        <div className="space-y-3">
          {education.map((edu) => (
            <div
              key={edu.school}
              className="rounded-lg border border-cyan-400/20 bg-[#071523]/85 p-3"
            >
              <div className="flex items-center justify-between gap-2">
                <p className="font-display text-sm font-semibold text-text">
                  {edu.school}
                </p>
                <span className="font-mono text-[10.5px] text-cyan-300">
                  {edu.period}
                </span>
              </div>
              <p className="mt-0.5 text-xs text-muted">{edu.credential}</p>
              {edu.detail && (
                <p className="mt-1 font-mono text-[10.5px] text-amber-300">
                  {edu.detail}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-amber-300">
          <Trophy size={14} />
          Achievements
        </h3>
        <div className="space-y-3">
          {achievements.map((ach) => (
            <div
              key={ach.title}
              className="rounded-lg border border-amber-400/30 bg-amber-500/[0.06] p-3"
            >
              <p className="font-display text-sm font-semibold text-amber-200">
                {ach.title}
              </p>
              <p className="mt-0.5 text-xs text-text/85">{ach.org}</p>
              <p className="mt-1 font-mono text-[10.5px] text-muted">
                {ach.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
