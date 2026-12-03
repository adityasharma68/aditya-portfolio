"use client";

export type AssistantExpression =
  | "idle"
  | "greeting"
  | "listening"
  | "thinking"
  | "processing"
  | "analyzing"
  | "searching"
  | "responding"
  | "completed"
  | "attention"
  | "error"
  | "playful";

export type AssistantState = AssistantExpression;

export const AVATAR_VARIATIONS = {
  bottomDefault: "/ai-avatar/Morgan-Bottom-card.png",
  bottomFull: "/ai-avatar/Morgan-Bottom.png",
  sidebarDefault: "/ai-avatar/Side-BarMorgan.png",
  idlePortrait: "/ai-avatar/ai07_idle.png",
} as const;

export const EXPRESSION_META: Record<
  AssistantExpression,
  {
    label: string;
    caption: string;
    accent: string;
    image: string;
  }
> = {
  idle: {
    label: "IDLE",
    caption: "Waiting for your command…",
    accent: "#38bdf8",
    image: "/ai-avatar/ai07_idle.png",
  },
  greeting: {
    label: "GREETING",
    caption: "Hi! How can I assist you?",
    accent: "#38bdf8",
    image: "/ai-avatar/ai07_greeting.png",
  },
  listening: {
    label: "LISTENING",
    caption: "I'm listening…",
    accent: "#22d3ee",
    image: "/ai-avatar/ai07_listening.png",
  },
  thinking: {
    label: "THINKING",
    caption: "Analyzing and planning…",
    accent: "#60a5fa",
    image: "/ai-avatar/ai07_thinking.png",
  },
  processing: {
    label: "PROCESSING",
    caption: "Processing your request…",
    accent: "#38bdf8",
    image: "/ai-avatar/ai07_processing.png",
  },
  analyzing: {
    label: "ANALYZING",
    caption: "Understanding information…",
    accent: "#22d3ee",
    image: "/ai-avatar/ai07_analyzing.png",
  },
  searching: {
    label: "SEARCHING",
    caption: "Retrieving relevant data…",
    accent: "#38bdf8",
    image: "/ai-avatar/ai07_searching.png",
  },
  responding: {
    label: "RESPONDING",
    caption: "Speaking with you…",
    accent: "#22d3ee",
    image: "/ai-avatar/ai07_responding.png",
  },
  completed: {
    label: "COMPLETED",
    caption: "Done! Task completed.",
    accent: "#34d399",
    image: "/ai-avatar/ai07_completed.png",
  },
  attention: {
    label: "ATTENTION",
    caption: "That's important!",
    accent: "#fbbf24",
    image: "/ai-avatar/ai07_attention.png",
  },
  error: {
    label: "ERROR",
    caption: "Something went wrong…",
    accent: "#f87171",
    image: "/ai-avatar/ai07_error.png",
  },
  playful: {
    label: "PLAYFUL",
    caption: "That's a great choice!",
    accent: "#f472b6",
    image: "/ai-avatar/ai07_playful.png",
  },
};

export const ALL_EXPRESSIONS = Object.keys(
  EXPRESSION_META
) as AssistantExpression[];

const PARTICLES = [
  { left: "18%", delay: "0s", duration: "2.6s", size: 3 },
  { left: "34%", delay: "0.8s", duration: "3.1s", size: 2 },
  { left: "52%", delay: "0.3s", duration: "2.4s", size: 3 },
  { left: "68%", delay: "1.4s", duration: "2.9s", size: 2 },
  { left: "82%", delay: "0.6s", duration: "2.7s", size: 2.5 },
];

export default function AssistantAvatar({
  state = "idle",
  size = 44,
  variant = "portrait",
  className = "",
}: {
  state?: AssistantExpression;
  size?: number;
  variant?: "portrait" | "hologram" | "fullbody";
  className?: string;
}) {
  const meta = EXPRESSION_META[state] ?? EXPRESSION_META.idle;
  const isScanning = state === "processing" || state === "analyzing";
  const isSearching = state === "searching";
  const isDownward = state === "processing";
  const isResponding = state === "responding";

  const poseTransform = isDownward
    ? "translateY(2px) rotateX(4deg)"
    : isResponding
    ? "scale(1.03)"
    : undefined;

  // Hologram Stage (Left Sidebar & Expanded Chat Header)
  if (variant === "hologram" || variant === "fullbody") {
    const stageWidth = size;
    const stageHeight =
      variant === "fullbody" ? Math.round(size * 1.48) : Math.round(size * 1.48);

    const activeSrc =
      state === "idle"
        ? variant === "hologram"
          ? AVATAR_VARIATIONS.sidebarDefault
          : AVATAR_VARIATIONS.bottomFull
        : meta.image;

    return (
      <div
        className={`relative flex flex-col items-center justify-end select-none ${className}`}
        style={{ width: stageWidth, height: stageHeight }}
      >
        {/* Ambient blue holographic aura */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-1 top-2 bottom-5 rounded-full blur-2xl transition-colors duration-500"
          style={{
            background: `radial-gradient(circle at 50% 45%, ${meta.accent}55 0%, rgba(14,165,233,0.18) 50%, transparent 75%)`,
          }}
        />

        <div
          className={`relative z-10 flex w-full flex-1 items-end justify-center overflow-hidden rounded-t-2xl transition-transform duration-300 ${
            isSearching
              ? "animate-holo-search"
              : isResponding
              ? "animate-holo-speak"
              : "animate-holo-breathe"
          }`}
          style={{
            transform: poseTransform,
            transformStyle: "preserve-3d",
            maskImage:
              "linear-gradient(to bottom, black 82%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, black 82%, transparent 100%)",
          }}
        >
          <div className="flex h-full w-full items-center justify-center px-1 pt-1 pb-3">
            <div
              className="relative h-full w-full overflow-hidden rounded-2xl border bg-[#06121e]"
              style={{
                borderColor: `${meta.accent}88`,
                boxShadow: `0 0 22px ${meta.accent}45, inset 0 0 18px ${meta.accent}30`,
              }}
            >
              <img
                src={activeSrc}
                alt={`MORGAN AI Assistant (${meta.label})`}
                className="h-full w-full object-cover object-top transition-all duration-200"
                draggable={false}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background: `radial-gradient(circle at 50% 25%, transparent 45%, ${meta.accent}26 100%)`,
                }}
              />
            </div>
          </div>

          {/* Subtle blink shimmer */}
          <div
            aria-hidden="true"
            className="animate-holo-blink pointer-events-none absolute inset-x-[24%] top-[27%] h-[7%] rounded-full bg-cyan-200/20 blur-[2px]"
          />

          {/* Scanline during processing / analyzing */}
          {isScanning && (
            <div
              aria-hidden="true"
              className="animate-holo-scan pointer-events-none absolute inset-x-0 top-0 h-8"
              style={{
                background: `linear-gradient(to bottom, transparent, ${meta.accent}66, transparent)`,
              }}
            />
          )}

          {state === "listening" && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-2 top-[22%] h-5 w-5 animate-ping rounded-full border border-cyan-300/60"
            />
          )}
        </div>

        {/* Live Voice Waveform Bars during Responding */}
        {isResponding && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-6 right-1 z-20 flex items-end gap-[2px] rounded-full border border-cyan-400/40 bg-[#061320]/85 px-1.5 py-1 shadow-[0_0_10px_rgba(34,211,238,0.4)]"
          >
            {[
              { h: 7, delay: "0ms" },
              { h: 12, delay: "120ms" },
              { h: 9, delay: "240ms" },
              { h: 13, delay: "80ms" },
              { h: 7, delay: "180ms" },
            ].map((bar, idx) => (
              <span
                key={idx}
                className="animate-holo-wave w-[2px] origin-bottom rounded-full bg-cyan-300"
                style={{ height: bar.h, animationDelay: bar.delay }}
              />
            ))}
          </div>
        )}

        {/* Rising holographic particles */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-2 bottom-4 z-20 h-16 overflow-hidden"
        >
          {PARTICLES.map((p, idx) => (
            <span
              key={idx}
              className="animate-holo-particle absolute bottom-0 rounded-full"
              style={{
                left: p.left,
                width: p.size,
                height: p.size,
                backgroundColor: meta.accent,
                boxShadow: `0 0 6px ${meta.accent}`,
                animationDelay: p.delay,
                animationDuration: p.duration,
              }}
            />
          ))}
        </div>

        {/* Circular Holographic Projection Base */}
        <div
          aria-hidden="true"
          className="relative z-10 -mt-3 flex w-[92%] flex-col items-center"
        >
          <div
            className="h-3.5 w-full rounded-[100%] border bg-[#061320]/90 transition-colors duration-300"
            style={{
              borderColor: `${meta.accent}cc`,
              boxShadow: `0 0 18px ${meta.accent}99, inset 0 0 10px ${meta.accent}80`,
            }}
          />
          <div
            className="-mt-2 h-2 w-[72%] rounded-[100%] border opacity-90"
            style={{
              borderColor: `${meta.accent}ee`,
              boxShadow: `0 0 12px ${meta.accent}`,
            }}
          />
          <div
            className="-mt-1.5 h-1.5 w-[44%] rounded-[100%]"
            style={{
              backgroundColor: `${meta.accent}cc`,
              boxShadow: `0 0 14px ${meta.accent}`,
            }}
          />
        </div>
      </div>
    );
  }

  // Bottom-Right Default Portrait Mode (Morgan-Bottom.png when idle, ai07_* when active)
  const portraitSrc =
    state === "idle" ? AVATAR_VARIATIONS.bottomDefault : meta.image;

  return (
    <div
      className={`relative shrink-0 ${className}`}
      style={{ width: size, height: size }}
    >
      <span
        className="animate-holo-breathe pointer-events-none absolute inset-0 rounded-full blur-md transition-all duration-300"
        style={{
          backgroundColor: meta.accent,
          opacity: state === "idle" ? 0.32 : 0.52,
        }}
        aria-hidden="true"
      />

      <div
        className={`relative h-full w-full overflow-hidden rounded-full border bg-[#06121e]/90 transition-all duration-200 ${
          isSearching
            ? "animate-holo-search"
            : isResponding
            ? "animate-holo-speak"
            : "animate-holo-breathe"
        }`}
        style={{
          borderColor: `${meta.accent}99`,
          transform: poseTransform,
          boxShadow: `0 0 16px ${meta.accent}40, inset 0 0 12px ${meta.accent}35`,
        }}
      >
        <img
          src={portraitSrc}
          alt={`MORGAN AI Assistant (${meta.label})`}
          className="h-full w-full object-cover object-top transition-opacity duration-150"
          draggable={false}
        />

        {isResponding && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-center gap-[2px] bg-gradient-to-t from-[#04101c]/90 via-[#04101c]/40 to-transparent pb-1 pt-2"
          >
            {[5, 9, 6, 10, 5].map((h, i) => (
              <span
                key={i}
                className="animate-holo-wave w-[2px] origin-bottom rounded-full bg-cyan-300"
                style={{ height: h, animationDelay: `${i * 95}ms` }}
              />
            ))}
          </div>
        )}

        {isScanning && (
          <div
            aria-hidden="true"
            className="animate-holo-scan pointer-events-none absolute inset-x-0 top-0 h-3"
            style={{
              background: `linear-gradient(to bottom, transparent, ${meta.accent}88, transparent)`,
            }}
          />
        )}
      </div>

      <span
        className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full ring-2 ring-ink transition-colors duration-300"
        style={{ backgroundColor: meta.accent }}
        aria-hidden="true"
      />
    </div>
  );
}
