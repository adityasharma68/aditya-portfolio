"use client";

import { useState } from "react";
import { ChevronUp, Layers } from "lucide-react";
import { WINDOWS, type WindowId } from "./windowConfig";

export default function DockBar({
  activeId,
  onSelect,
}: {
  activeId: WindowId;
  onSelect: (id: WindowId) => void;
}) {
  const [expanded, setExpanded] = useState(false);
  const [hoveredId, setHoveredId] = useState<WindowId | null>(null);
  const activeWin = WINDOWS.find((w) => w.id === activeId)!;

  return (
    <div
      onMouseEnter={() => setExpanded(true)}
      onMouseLeave={() => {
        setExpanded(false);
        setHoveredId(null);
      }}
      onFocus={() => setExpanded(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) {
          setExpanded(false);
          setHoveredId(null);
        }
      }}
      className="relative mx-auto mt-auto flex min-h-[44px] w-full max-w-[780px] items-center justify-center px-4 pb-0"
    >
      {/* Compact Default Pill (collapses smoothly when expanded) */}
      <button
        type="button"
        onClick={() => setExpanded(true)}
        aria-expanded={expanded}
        aria-label="Expand holographic dock bar"
        className={`inline-flex cursor-pointer items-center gap-2 rounded-full border border-cyan-400/45 bg-[#071523]/95 px-4 py-1.5 font-mono text-[10.5px] tracking-[0.16em] text-cyan-200 shadow-[0_0_16px_rgba(34,211,238,0.16)] backdrop-blur-md transition-all duration-200 ${
          expanded
            ? "pointer-events-none scale-90 opacity-0"
            : "scale-100 opacity-100 hover:border-cyan-300"
        }`}
      >
        <Layers size={12} className="text-cyan-300" />
        <span>DOCK</span>
        <span className="text-cyan-400/50">·</span>
        <span className="inline-flex items-center gap-1.5 text-amber-300">
          {activeWin.icon}
          <span className="tracking-normal font-medium">
            {activeWin.shortLabel}
          </span>
        </span>
        <ChevronUp size={12} className="text-cyan-300" />
      </button>

      {/* Smoothly Expanded Single Dock Bar with Icons + Visible Tab Labels */}
      <nav
        aria-label="Holographic OS Dock"
        className={`absolute inset-x-0 bottom-0 mx-auto flex w-fit max-w-full flex-wrap items-center justify-center gap-1.5 rounded-xl border border-cyan-400/50 bg-[#06121e]/95 px-3 py-2 shadow-[0_0_32px_rgba(34,211,238,0.22)] backdrop-blur-md transition-all duration-300 ease-out origin-bottom ${
          expanded
            ? "pointer-events-auto translate-y-0 scale-100 opacity-100"
            : "pointer-events-none translate-y-2 scale-90 opacity-0"
        }`}
      >
        {WINDOWS.map((win) => {
          const isActive = activeId === win.id;
          const isHovered = hoveredId === win.id;

          return (
            <button
              key={win.id}
              type="button"
              onMouseEnter={() => setHoveredId(win.id)}
              onMouseLeave={() => setHoveredId(null)}
              onClick={() => onSelect(win.id)}
              className={`relative inline-flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-1.5 font-mono text-xs transition-all duration-200 ${
                isActive
                  ? "border-cyan-300 bg-cyan-500/25 text-cyan-50 shadow-[0_0_14px_rgba(34,211,238,0.32)]"
                  : isHovered
                  ? "-translate-y-0.5 border-cyan-400/70 bg-cyan-500/15 text-cyan-100 shadow-[0_0_12px_rgba(34,211,238,0.2)]"
                  : "border-cyan-400/20 bg-[#081624]/85 text-text/80"
              }`}
            >
              <span
                className={`transition-transform duration-200 ${
                  isHovered ? "scale-110 text-cyan-200" : isActive ? "text-cyan-300" : "text-cyan-300/75"
                }`}
              >
                {win.icon}
              </span>
              <span className="whitespace-nowrap font-medium">
                {win.shortLabel}
              </span>
              {isActive && (
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-amber-300 shadow-[0_0_6px_#fcd34d]"
                />
              )}
            </button>
          );
        })}
      </nav>
    </div>
  );
}
