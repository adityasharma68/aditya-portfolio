"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Layers, X } from "lucide-react";
import { profile } from "@/lib/data";
import ProjectsPanel from "@/components/sections/ProjectsPanel";
import ExperiencePanel from "@/components/sections/ExperiencePanel";
import SkillsPanel from "@/components/sections/SkillsPanel";
import EducationPanel from "@/components/sections/EducationPanel";
import ContactPanel from "@/components/sections/ContactPanel";
import NeuralGraphView, {
  type NeuralSelectedItem,
} from "@/components/sections/NeuralGraphView";
import DockBar from "./DockBar";
import { SLOT_TRANSFORMS, WINDOWS, type WindowId } from "./windowConfig";

export default function HolographicWindowStage() {
  const [windowOrder, setWindowOrder] = useState<WindowId[]>([
    "neural",
    "projects",
    "experience",
    "skills",
    "education",
    "contact",
  ]);
  const [neuralFocus, setNeuralFocus] = useState<NeuralSelectedItem>({
    kind: "project",
    slug: "taskflow",
  });

  const activeId = windowOrder[0];

  function bringToFront(id: WindowId) {
    setWindowOrder((prev) => [id, ...prev.filter((w) => w !== id)]);
  }

  function sendToBack(id: WindowId) {
    setWindowOrder((prev) => [...prev.filter((w) => w !== id), id]);
  }

  function openInNeuralGraph(item: NeuralSelectedItem) {
    setNeuralFocus(item);
    bringToFront("neural");
  }

  function renderWindowBody(id: WindowId) {
    switch (id) {
      case "projects":
        return <ProjectsPanel onInspectNeural={openInNeuralGraph} />;
      case "experience":
        return <ExperiencePanel onInspectNeural={openInNeuralGraph} />;
      case "skills":
        return <SkillsPanel />;
      case "education":
        return <EducationPanel />;
      case "contact":
        return <ContactPanel />;
      case "neural":
        return <NeuralGraphView initialSelected={neuralFocus} />;
    }
  }

  return (
    <div className="flex min-h-[calc(100vh-1.5rem)] flex-col justify-between gap-2">
      {/* Subtle Holographic OS Status Line */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-1">
        <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] text-cyan-300/80">
          <Layers size={13} className="text-cyan-400" />
          <span>HOLOGRAPHIC OS WINDOWING SYSTEM</span>
        </div>
        <span className="font-mono text-[10.5px] text-muted">
          Click any floating window or dock icon to focus · Open full detail pages via ↗
        </span>
      </div>

      {/* ================= DESKTOP STACKED 3D CARD-DECK (TIME MACHINE STYLE) ================= */}
      <div className="relative hidden flex-1 overflow-x-clip py-0.5 md:flex md:items-start md:justify-center md:pr-24">
        <div className="relative h-[calc(100vh-7.25rem)] min-h-[540px] w-[98%] max-w-[1320px]">
          {WINDOWS.map((win) => {
            const slotIndex = windowOrder.indexOf(win.id);
            const slot = SLOT_TRANSFORMS[slotIndex] ?? SLOT_TRANSFORMS[5];
            const isFront = slotIndex === 0;

            return (
              <div
                key={win.id}
                onClick={() => {
                  if (!isFront) bringToFront(win.id);
                }}
                role={isFront ? undefined : "button"}
                tabIndex={isFront ? undefined : 0}
                onKeyDown={(e) => {
                  if (!isFront && (e.key === "Enter" || e.key === " ")) {
                    e.preventDefault();
                    bringToFront(win.id);
                  }
                }}
                aria-label={
                  isFront ? win.title : `Bring ${win.title} window to front`
                }
                style={{
                  zIndex: slot.z,
                  opacity: slot.opacity,
                  filter: `blur(${slot.blurPx}px)`,
                  transform: `translateY(${slot.yPx}px) scale(${slot.scale})`,
                }}
                className={`absolute inset-x-0 top-[92px] mx-auto h-[calc(100%-108px)] w-full origin-top transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  isFront
                    ? "cursor-default"
                    : "cursor-pointer hover:!opacity-95 hover:![filter:blur(0px)]"
                }`}
              >
                <div
                  style={{
                    backgroundColor: "#07111a",
                    animationDelay: isFront ? "0s" : `${slotIndex * -1.1}s`,
                  }}
                  className={`animate-os-float flex h-full flex-col overflow-hidden rounded-xl border bg-[#07111a] transition-shadow duration-300 ${
                    isFront
                      ? "border-cyan-300/80 shadow-[0_22px_60px_rgba(34,211,238,0.24),0_0_0_1px_rgba(34,211,238,0.22)]"
                      : "border-cyan-400/35 shadow-[0_14px_34px_rgba(0,0,0,0.7)]"
                  }`}
                >
                  {/* Glowing Gradient Window Titlebar */}
                  <div
                    className={`flex shrink-0 items-center justify-between bg-gradient-to-r px-4 py-2 ${win.titleGradient}`}
                  >
                    <div className="flex items-center gap-2 font-mono text-[11px] font-semibold text-slate-950">
                      {win.icon}
                      <span>{profile.name}</span>
                      <span className="opacity-60">//</span>
                      <span className="tracking-wider">{win.title}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <Link
                        href={win.href}
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1 rounded bg-slate-950/20 px-2 py-0.5 font-mono text-[10px] font-semibold text-slate-950 hover:bg-slate-950/35"
                      >
                        Full Page
                        <ArrowUpRight size={10} />
                      </Link>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          if (isFront) {
                            sendToBack(win.id);
                          } else {
                            bringToFront(win.id);
                          }
                        }}
                        aria-label={
                          isFront
                            ? `Send ${win.title} to back`
                            : `Focus ${win.title}`
                        }
                        className="cursor-pointer rounded p-0.5 text-slate-950/80 hover:bg-slate-950/20"
                      >
                        <X size={12} />
                      </button>
                    </div>
                  </div>

                  {/* Window Title & Content */}
                  <div
                    className={`flex-1 p-5 transition-opacity duration-300 ${
                      isFront
                        ? "visible overflow-x-hidden overflow-y-auto opacity-100"
                        : "invisible pointer-events-none select-none overflow-hidden opacity-0"
                    }`}
                  >
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                      <h2 className="font-display text-xl font-bold tracking-[0.08em] text-text">
                        {win.title}
                      </h2>
                      {isFront && (
                        <Link
                          href={win.href}
                          className="inline-flex items-center gap-1 font-mono text-[11px] text-cyan-300 hover:underline"
                        >
                          Open {win.shortLabel} Page
                          <ArrowUpRight size={12} />
                        </Link>
                      )}
                    </div>
                    {renderWindowBody(win.id)}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ================= MOBILE ACTIVE WINDOW VIEW ================= */}
      <div className="md:hidden">
        {(() => {
          const activeWin = WINDOWS.find((w) => w.id === activeId)!;
          return (
            <div className="overflow-hidden rounded-xl border border-cyan-300/65 bg-[#06121e]/95 shadow-[0_0_24px_rgba(34,211,238,0.16)]">
              <div
                className={`flex items-center justify-between bg-gradient-to-r px-4 py-2 ${activeWin.titleGradient}`}
              >
                <div className="flex items-center gap-2 font-mono text-[11px] font-semibold text-slate-950">
                  {activeWin.icon}
                  <span>{activeWin.title}</span>
                </div>
                <Link
                  href={activeWin.href}
                  className="inline-flex items-center gap-1 rounded bg-slate-950/20 px-2 py-0.5 font-mono text-[10px] font-semibold text-slate-950"
                >
                  Full Page
                  <ArrowUpRight size={10} />
                </Link>
              </div>
              <div className="p-4">{renderWindowBody(activeWin.id)}</div>
            </div>
          );
        })()}
      </div>

      {/* ================= BOTTOM HOLOGRAPHIC DOCK BAR ================= */}
      <div className="flex w-full justify-center md:pr-28 lg:pr-32">
        <DockBar activeId={activeId} onSelect={bringToFront} />
      </div>
    </div>
  );
}
