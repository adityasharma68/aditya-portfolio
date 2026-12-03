"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Send, Sparkles, X } from "lucide-react";
import AssistantAvatar, {
  ALL_EXPRESSIONS,
  EXPRESSION_META,
  type AssistantExpression,
} from "./AssistantAvatar";
import AssistantMessage, { type Message } from "./AssistantMessage";
import { getLocalReply } from "@/lib/assistantKnowledge";

const STORAGE_KEY = "morgan-chat-history";
const NUDGE_SEEN_KEY = "morgan-nudge-shown";
const NUDGE_DELAY_MS = 60_000;

const QUICK_REPLIES = [
  { label: "Tell me about projects", message: "Tell me about your projects" },
  {
    label: "What technologies are used?",
    message: "What technologies and skills do you use?",
  },
  { label: "Show experience", message: "Show me your work experience" },
  { label: "Download resume", message: "Can I download your resume?" },
];

function seedMessage(): Message {
  return {
    id: "seed",
    role: "assistant",
    content:
      "Hi, I'm MORGAN — Aditya's portfolio assistant. Ask me about his projects, skills, or experience, or tap a suggestion below.",
  };
}

function classifyQueryStage(q: string): "searching" | "analyzing" {
  const lower = q.toLowerCase();
  if (
    lower.includes("project") ||
    lower.includes("experience") ||
    lower.includes("resume") ||
    lower.includes("taskflow") ||
    lower.includes("taxease") ||
    lower.includes("hackathon")
  ) {
    return "searching";
  }
  return "analyzing";
}

function classifyOutcomeExpression(q: string): AssistantExpression {
  const lower = q.toLowerCase();
  if (/^(hi|hey|hello|yo)\b/.test(lower)) return "greeting";
  if (
    lower.includes("thank") ||
    lower.includes("awesome") ||
    lower.includes("cool") ||
    lower.includes("nice") ||
    lower.includes("joke") ||
    lower.includes("playful") ||
    lower.includes("who are you")
  ) {
    return "playful";
  }
  if (
    lower.includes("hire") ||
    lower.includes("available") ||
    lower.includes("important") ||
    lower.includes("award") ||
    lower.includes("contact")
  ) {
    return "attention";
  }
  return "completed";
}

export default function AIAssistant() {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [messages, setMessages] = useState<Message[]>([seedMessage()]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [expression, setExpression] = useState<AssistantExpression>("idle");
  const [showExpressions, setShowExpressions] = useState(false);
  const [showNudge, setShowNudge] = useState(false);

  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const hydrated = useRef(false);
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  function clearTimers() {
    timersRef.current.forEach((t) => clearTimeout(t));
    timersRef.current = [];
  }

  function scheduleTimer(fn: () => void, ms: number) {
    const id = setTimeout(fn, ms);
    timersRef.current.push(id);
  }

  // Restore this session's conversation, if any.
  useEffect(() => {
    try {
      const saved = sessionStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Message[];
        if (Array.isArray(parsed) && parsed.length > 0) setMessages(parsed);
      }
    } catch {
      // corrupted or unavailable storage — ignore, keep default seed
    }
    hydrated.current = true;
    setMounted(true);
    return () => clearTimers();
  }, []);

  useEffect(() => {
    if (!hydrated.current) return;
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
    } catch {
      // non-fatal
    }
  }, [messages]);

  useEffect(() => {
    if (!mounted) return;
    if (open) {
      setShowNudge(false);
      try {
        sessionStorage.setItem(NUDGE_SEEN_KEY, "1");
      } catch {
        // non-fatal
      }
      return;
    }

    try {
      if (sessionStorage.getItem(NUDGE_SEEN_KEY) === "1") return;
    } catch {
      // non-fatal
    }

    const timer = window.setTimeout(() => {
      try {
        sessionStorage.setItem(NUDGE_SEEN_KEY, "1");
      } catch {
        // non-fatal
      }
      setShowNudge(true);
    }, NUDGE_DELAY_MS);

    return () => window.clearTimeout(timer);
  }, [mounted, open]);

  useEffect(() => {
    if (open) {
      inputRef.current?.focus();
      clearTimers();
      setExpression("greeting");
      scheduleTimer(() => setExpression("idle"), 2400);
    } else {
      setShowExpressions(false);
      setExpression("idle");
    }
  }, [open]);

  useEffect(() => {
    listRef.current?.scrollTo({
      top: listRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, loading]);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  function handleInputChange(value: string) {
    setInput(value);
    if (loading) return;
    clearTimers();
    if (value.trim().length > 0) {
      setExpression("listening");
      scheduleTimer(() => setExpression("idle"), 1500);
    } else {
      setExpression("idle");
    }
  }

  async function handleSend(raw?: string) {
    const text = (raw ?? input).trim();
    if (loading) return;
    if (!text) {
      clearTimers();
      setExpression("attention");
      scheduleTimer(() => setExpression("idle"), 1600);
      return;
    }

    clearTimers();
    setMessages((m) => [
      ...m,
      { id: crypto.randomUUID(), role: "user", content: text },
    ]);
    setInput("");
    setLoading(true);

    // Multi-stage cognitive expression sequence
    setExpression("thinking");
    scheduleTimer(() => setExpression("processing"), 380);
    scheduleTimer(() => setExpression(classifyQueryStage(text)), 820);

    let hadError = false;
    let replyLength = 120;
    const historyPayload = messages
      .filter((m) => m.id !== "seed")
      .slice(-8)
      .map((m) => ({ role: m.role, content: m.content }));
    try {
      const res = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text, history: historyPayload }),
      });
      if (!res.ok) throw new Error("Request failed");
      const data = await res.json();
      replyLength = String(data.content ?? "").length;
      setMessages((m) => [
        ...m,
        {
          id: crypto.randomUUID(),
          role: "assistant",
          content: data.content,
          action: data.action,
        },
      ]);
    } catch {
      hadError = true;
      const fallback = getLocalReply(text);
      replyLength = fallback.content.length;
      setMessages((m) => [
        ...m,
        {
          id: crypto.randomUUID(),
          role: "assistant",
          content: fallback.content,
          action: fallback.action,
        },
      ]);
    } finally {
      clearTimers();
      setLoading(false);
      const speakMs = Math.min(4200, Math.max(2500, replyLength * 22));
      if (hadError) {
        setExpression("error");
        scheduleTimer(() => setExpression("responding"), 1000);
        scheduleTimer(() => setExpression("completed"), 1000 + speakMs);
        scheduleTimer(() => setExpression("idle"), 2800 + speakMs);
      } else {
        const followUp = classifyOutcomeExpression(text);
        setExpression("responding");
        scheduleTimer(() => setExpression(followUp), speakMs);
        scheduleTimer(() => setExpression("idle"), speakMs + 2000);
      }
    }
  }

  function triggerExpressionPreview(exp: AssistantExpression) {
    clearTimers();
    setExpression(exp);
    if (exp !== "idle") {
      scheduleTimer(() => setExpression("idle"), 3500);
    }
  }

  const exprMeta = EXPRESSION_META[expression];

  if (!mounted) return null;

  return createPortal(
    <div className="fixed bottom-3.5 right-4 z-[999] flex flex-col items-end gap-2.5 sm:bottom-4 sm:right-5">
      {open && (
        <div
          role="dialog"
          aria-label="MORGAN, Aditya's AI assistant"
          className="flex h-[min(650px,82vh)] w-[calc(100vw-2rem)] max-w-[395px] flex-col overflow-hidden rounded-xl border border-cyan-400/60 bg-[#06101a] shadow-[0_24px_64px_rgba(0,0,0,0.9),0_0_32px_rgba(34,211,238,0.22)] sm:h-[min(580px,78vh)]"
        >
          {/* Header with holographic avatar & expression readout */}
          <div className="relative flex items-center gap-3.5 overflow-hidden border-b border-cyan-400/25 bg-[#091928] px-4 py-3">
            <div
              className="pointer-events-none absolute inset-0 bg-dot-grid bg-dot-grid opacity-[0.14]"
              aria-hidden="true"
            />
            <button
              type="button"
              onClick={() =>
                triggerExpressionPreview(
                  expression === "playful" ? "greeting" : "playful"
                )
              }
              title="Click to interact with MORGAN"
              className="relative shrink-0 cursor-pointer"
            >
              <AssistantAvatar
                state={expression}
                size={76}
                variant="fullbody"
              />
            </button>
            <div className="relative min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <p className="font-display text-base font-semibold tracking-wide text-text">
                  MORGAN
                </p>
                <span
                  className="rounded border px-1.5 py-0.5 font-mono text-[9.5px] font-semibold tracking-wider"
                  style={{
                    borderColor: `${exprMeta.accent}66`,
                    color: exprMeta.accent,
                    backgroundColor: `${exprMeta.accent}18`,
                  }}
                >
                  {exprMeta.label}
                </span>
              </div>
              <p className="mt-1 font-mono text-[11px] leading-snug text-muted">
                {exprMeta.caption}
              </p>
              <div className="mt-2.5 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowExpressions((v) => !v)}
                  aria-label="Toggle expression reactions"
                  title="Preview all 12 expressions"
                  className={`inline-flex cursor-pointer items-center rounded-md border px-2 py-1 font-mono text-[10px] transition-colors ${
                    showExpressions
                      ? "border-cyan-400 bg-cyan-500/20 text-cyan-200"
                      : "border-cyan-400/25 text-muted hover:border-cyan-400/60 hover:text-cyan-200"
                  }`}
                >
                  <Sparkles size={11} className="mr-1" />
                  12x Reactions
                </button>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close assistant"
                  className="ml-auto cursor-pointer rounded-md border border-cyan-400/20 p-1.5 text-muted transition-colors hover:bg-panel2 hover:text-text"
                >
                  <X size={15} />
                </button>
              </div>
            </div>
          </div>

          {/* Collapsible 12-Expression Front-View Showcase */}
          {showExpressions && (
            <div className="border-b border-cyan-400/20 bg-[#06101a]/95 px-3 py-2.5">
              <div className="mb-2 flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-wider text-cyan-300">
                  Front-View Expressions (Tap to preview)
                </span>
                <span className="font-mono text-[9.5px] text-muted">
                  {exprMeta.label}
                </span>
              </div>
              <div className="grid grid-cols-4 gap-1.5">
                {ALL_EXPRESSIONS.map((exp) => {
                  const m = EXPRESSION_META[exp];
                  const active = expression === exp;
                  return (
                    <button
                      key={exp}
                      type="button"
                      onClick={() => triggerExpressionPreview(exp)}
                      className={`flex cursor-pointer flex-col items-center gap-1 rounded border p-1 transition-all ${
                        active
                          ? "border-cyan-300 bg-cyan-500/20"
                          : "border-cyan-400/15 bg-panel/70 hover:border-cyan-400/45"
                      }`}
                    >
                      <img
                        src={m.image}
                        alt={m.label}
                        className="h-9 w-9 rounded object-cover object-top"
                      />
                      <span className="font-mono text-[8.5px] tracking-tight text-text/90">
                        {m.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Messages */}
          <div
            ref={listRef}
            className="flex-1 space-y-3 overflow-y-auto px-4 py-4"
          >
            {messages.map((m) => (
              <AssistantMessage key={m.id} message={m} />
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="flex items-center gap-1 rounded-lg border border-cyan-400/25 bg-panel2/60 px-3.5 py-3">
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-cyan-300 [animation-delay:-0.3s]" />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-cyan-300 [animation-delay:-0.15s]" />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-cyan-300" />
                </div>
              </div>
            )}
          </div>

          {/* Quick replies */}
          <div className="flex flex-wrap gap-1.5 border-t border-cyan-400/20 px-4 py-2.5">
            {QUICK_REPLIES.map((q) => (
              <button
                key={q.label}
                type="button"
                onClick={() => handleSend(q.message)}
                disabled={loading}
                className="whitespace-nowrap rounded-full border border-cyan-400/25 px-2.5 py-1 font-mono text-[11px] text-muted transition-colors hover:border-cyan-400/60 hover:text-cyan-200 disabled:opacity-50"
              >
                {q.label}
              </button>
            ))}
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex items-center gap-2 border-t border-cyan-400/20 p-3"
          >
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => handleInputChange(e.target.value)}
              placeholder="Ask about projects, skills…"
              aria-label="Message MORGAN"
              className="flex-1 rounded-md border border-cyan-400/25 bg-ink px-3 py-2 text-[13px] text-text placeholder:text-muted/60 focus:border-cyan-400 focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading}
              aria-label="Send message"
              className="rounded-md bg-cyan-400 p-2 text-ink transition-transform hover:-translate-y-0.5 disabled:opacity-40 disabled:hover:translate-y-0"
            >
              <Send size={15} />
            </button>
          </form>
        </div>
      )}

      {/* 60-second Holographic AI Speech Bubble Nudge */}
      {!open && showNudge && (
        <div
          role="region"
          aria-label="MORGAN assistant prompt"
          className="animate-fade-up relative mb-1 flex max-w-[248px] items-start gap-2 rounded-xl border border-cyan-400/60 bg-[#06101a] px-3 py-2.5 shadow-[0_14px_36px_rgba(0,0,0,0.88),0_0_24px_rgba(34,211,238,0.24)] transition-colors hover:border-cyan-300"
        >
          <button
            type="button"
            onClick={() => {
              setShowNudge(false);
              setOpen(true);
            }}
            className="flex-1 cursor-pointer text-left focus:outline-none"
          >
            <div className="mb-1 flex items-center gap-1.5 font-mono text-[9.5px] font-semibold tracking-wider text-cyan-300">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cyan-400" />
              MORGAN // AI READY
            </div>
            <p className="text-[12px] leading-snug text-text">
              Need anything? Ask anything about Aditya here freely!
            </p>
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setShowNudge(false);
              try {
                sessionStorage.setItem(NUDGE_SEEN_KEY, "1");
              } catch {
                // non-fatal
              }
            }}
            aria-label="Dismiss MORGAN popup"
            title="Dismiss"
            className="mt-0.5 shrink-0 cursor-pointer rounded p-0.5 text-muted transition-colors hover:bg-panel2 hover:text-cyan-200"
          >
            <X size={13} />
          </button>

          {/* Speech-bubble pointer aimed at ASK MORGAN button */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-[6px] right-9 h-3 w-3 rotate-45 border-b border-r border-cyan-400/60 bg-[#06101a]"
          />
        </div>
      )}

      {/* Bottom-Right Launcher: Face-only when closed; compact minimize pill when open */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close AI assistant" : "Open AI assistant, MORGAN"}
        aria-expanded={open}
        className={`group relative flex cursor-pointer flex-col items-center border border-cyan-400/50 bg-[#06101a] shadow-[0_12px_32px_rgba(0,0,0,0.85),0_0_24px_rgba(34,211,238,0.22)] transition-all hover:-translate-y-0.5 hover:border-cyan-300 ${
          open ? "rounded-full px-3.5 py-1.5" : "rounded-2xl px-2.5 pt-2 pb-1.5"
        }`}
      >
        {!open && (
          <AssistantAvatar
            state={expression}
            size={64}
            variant="portrait"
          />
        )}
        <span
          className={`inline-flex items-center gap-1.5 font-mono text-[9.5px] font-semibold tracking-wider text-cyan-200 ${
            open ? "" : "mt-1"
          }`}
        >
          <span
            className="h-1.5 w-1.5 animate-pulse rounded-full"
            style={{ backgroundColor: exprMeta.accent }}
          />
          {open ? "MINIMIZE MORGAN" : "ASK MORGAN"}
        </span>
      </button>
    </div>,
    document.body
  );
}
