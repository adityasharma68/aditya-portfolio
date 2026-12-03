"use client";

import { Cpu } from "lucide-react";
import { skills } from "@/lib/data";

const SKILL_BARS = [
  { name: "React.js", level: 92 },
  { name: "Next.js", level: 88 },
  { name: "Node.js", level: 86 },
  { name: "Express.js", level: 84 },
  { name: "TypeScript", level: 82 },
  { name: "PostgreSQL", level: 80 },
  { name: "MongoDB", level: 82 },
  { name: "MySQL", level: 78 },
  { name: "Groq API (Llama 3.1)", level: 85 },
  { name: "REST API & JWT", level: 88 },
];

export default function SkillsPanel() {
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2">
        {SKILL_BARS.map((skill) => (
          <div key={skill.name} className="flex items-center gap-3">
            <span className="w-32 shrink-0 font-mono text-xs text-text/90">
              {skill.name}
            </span>
            <div className="h-2 flex-1 overflow-hidden rounded-full bg-[#0d1f30] ring-1 ring-cyan-400/25">
              <div
                className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-teal to-fuchsia-400 shadow-[0_0_10px_rgba(34,211,238,0.4)]"
                style={{ width: `${skill.level}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-3 border-t border-cyan-400/15 pt-4 sm:grid-cols-2">
        {Object.entries(skills).map(([group, items]) => (
          <div
            key={group}
            className="rounded-lg border border-cyan-400/20 bg-[#071523]/80 p-3"
          >
            <p className="flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-wider text-cyan-300">
              <Cpu size={11} />
              {group}
            </p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {items.map((item) => (
                <span
                  key={item}
                  className="rounded border border-cyan-400/25 bg-cyan-500/10 px-2 py-0.5 font-mono text-[10.5px] text-text/90"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
