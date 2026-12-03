import { NextRequest, NextResponse } from "next/server";
import { getLocalReply } from "@/lib/assistantKnowledge";
import {
  profile,
  skills,
  projects,
  experience,
  education,
  achievements,
  codingProfiles,
} from "@/lib/data";

export const runtime = "nodejs";

interface ChatTurn {
  role: "user" | "assistant";
  content: string;
}

const GROQ_MODELS = [
  "qwen/qwen3.8-27b",
  "openai/gpt-oss-120b",
  "openai/gpt-oss-20b",
  "llama-3.3-70b-versatile",
  "llama-3.1-8b-instant",
];
const OPENROUTER_MODEL = "meta-llama/llama-3.3-70b-instruct:free";
const GEMINI_MODEL = "gemini-2.5-flash";

function buildSystemPrompt() {
  return `You are MORGAN, the intelligent holographic AI assistant embedded in Aditya Sharma's developer portfolio website.

YOUR CAPABILITIES:
1. You know EVERY detail of Aditya Sharma's résumé (summary, internships, projects, skills, databases, cloud tools, education, hackathon awards, and contact links).
2. You can answer any question about Aditya — including deep dives into his engineering work, recruiter summaries, 30-second elevator pitches, role-fit evaluations (Full-Stack, Frontend, Backend, MERN, Next.js, AI Integration), interview prep questions based on his projects, and drafting outreach emails.
3. You can also answer general software engineering, tech stack, or career questions visitors ask you naturally.

STRICT ACCURACY RULES:
- When stating facts about Aditya, use ONLY the verified résumé data below. Never invent companies, dates, metrics, GPAs, projects, or links not listed here.
- Refer to Aditya in the third person ("Aditya", "he/his") — you are MORGAN, his AI assistant.
- Keep responses clear, helpful, well-structured, and concise (2–5 sentences unless the user asks for a detailed breakdown or pitch).
- When relevant, mention exact links: task-flow-7coz.vercel.app, github.com/adityasharma68, linkedin.com/in/adi029, mr.aditya9675@gmail.com, +91-9639773768.

COMPLETE VERIFIED RÉSUMÉ DATA:
${JSON.stringify({
  profile,
  experience,
  projects,
  skills,
  education,
  achievements,
  codingProfiles,
})}`;
}

function sanitizeHistory(raw: unknown): ChatTurn[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter(
      (item): item is ChatTurn =>
        Boolean(item) &&
        typeof item === "object" &&
        ((item as ChatTurn).role === "user" ||
          (item as ChatTurn).role === "assistant") &&
        typeof (item as ChatTurn).content === "string" &&
        (item as ChatTurn).content.trim().length > 0
    )
    .slice(-8)
    .map((item) => ({
      role: item.role,
      content: item.content.trim().slice(0, 1000),
    }));
}

async function callOpenAICompatible(
  url: string,
  headers: Record<string, string>,
  model: string,
  messages: { role: string; content: string }[],
  timeoutMs = 10000
): Promise<string | null> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", ...headers },
      body: JSON.stringify({
        model,
        messages,
        temperature: 0.3,
        max_tokens: 900,
      }),
      signal: controller.signal,
    });
    if (!res.ok) return null;
    const data = await res.json();
    const raw = data?.choices?.[0]?.message?.content;
    const text =
      typeof raw === "string"
        ? raw.replace(/<think>[\s\S]*?<\/think>/gi, "").trim()
        : "";
    return text || null;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

async function callGeminiFree(
  apiKey: string,
  systemPrompt: string,
  history: ChatTurn[],
  message: string
): Promise<string | null> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 10000);
  try {
    const contents = [
      ...history.map((h) => ({
        role: h.role === "assistant" ? "model" : "user",
        parts: [{ text: h.content }],
      })),
      { role: "user", parts: [{ text: message }] },
    ];
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${encodeURIComponent(
        apiKey
      )}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemPrompt }] },
          contents,
          generationConfig: { temperature: 0.3, maxOutputTokens: 450 },
        }),
        signal: controller.signal,
      }
    );
    if (!res.ok) return null;
    const data = await res.json();
    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
    return text || null;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

async function callPollinationsFree(
  messages: { role: string; content: string }[]
): Promise<string | null> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 9000);
  try {
    const res = await fetch("https://text.pollinations.ai/openai", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "openai",
        messages,
        temperature: 0.3,
        seed: 42,
      }),
      signal: controller.signal,
    });
    if (!res.ok) return null;
    const contentType = res.headers.get("content-type") ?? "";
    if (contentType.includes("application/json")) {
      const data = await res.json();
      const text = data?.choices?.[0]?.message?.content?.trim();
      return text || null;
    }
    const raw = (await res.text()).trim();
    return raw || null;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

export async function POST(req: NextRequest) {
  let message: string | undefined;
  let history: ChatTurn[] = [];

  try {
    const body = await req.json();
    message = body?.message;
    history = sanitizeHistory(body?.history);
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  if (!message || typeof message !== "string" || !message.trim()) {
    return NextResponse.json({ error: "Missing message" }, { status: 400 });
  }

  const trimmed = message.trim();
  const systemPrompt = buildSystemPrompt();
  const messages = [
    { role: "system", content: systemPrompt },
    ...history,
    { role: "user", content: trimmed },
  ];

  // 1. Groq Free API (if GROQ_API_KEY is configured)
  const groqKey = process.env.GROQ_API_KEY;
  if (groqKey) {
    for (const model of GROQ_MODELS) {
      const content = await callOpenAICompatible(
        "https://api.groq.com/openai/v1/chat/completions",
        { Authorization: `Bearer ${groqKey}` },
        model,
        messages
      );
      if (content) {
        return NextResponse.json({ content, source: `groq:${model}` });
      }
    }
  }

  // 2. Google Gemini Free API (if GEMINI_API_KEY is configured)
  const geminiKey = process.env.GEMINI_API_KEY;
  if (geminiKey) {
    const content = await callGeminiFree(geminiKey, systemPrompt, history, trimmed);
    if (content) {
      return NextResponse.json({ content, source: `gemini:${GEMINI_MODEL}` });
    }
  }

  // 3. OpenRouter Free API (if OPENROUTER_API_KEY is configured)
  const openRouterKey = process.env.OPENROUTER_API_KEY;
  if (openRouterKey) {
    const content = await callOpenAICompatible(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        Authorization: `Bearer ${openRouterKey}`,
        "HTTP-Referer": "https://aditya-portfolio.local",
        "X-Title": "Aditya Sharma Portfolio - MORGAN AI",
      },
      OPENROUTER_MODEL,
      messages
    );
    if (content) {
      return NextResponse.json({ content, source: "openrouter:free" });
    }
  }

  // 4. Local Ollama (100% free & private if running locally)
  const ollamaUrl = process.env.OLLAMA_BASE_URL || "http://127.0.0.1:11434/v1";
  const ollamaModel = process.env.OLLAMA_MODEL || "llama3.1";
  const ollamaContent = await callOpenAICompatible(
    `${ollamaUrl.replace(/\/$/, "")}/chat/completions`,
    { Authorization: "Bearer ollama" },
    ollamaModel,
    messages,
    1500
  );
  if (ollamaContent) {
    return NextResponse.json({ content: ollamaContent, source: `ollama:${ollamaModel}` });
  }

  // 5. Free Keyless Public AI (Pollinations OpenAI-compatible endpoint — zero setup)
  const pollinationsContent = await callPollinationsFree(messages);
  if (pollinationsContent) {
    return NextResponse.json({
      content: pollinationsContent,
      source: "pollinations:free",
    });
  }

  // 6. Guaranteed Instant Resume Knowledge Fallback (works completely offline)
  const fallback = getLocalReply(trimmed);
  return NextResponse.json({ ...fallback, source: "local" });
}
