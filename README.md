<<<<<<< HEAD
# Aditya Sharma — Portfolio

A personal portfolio built with **Next.js 14 (App Router)**, **TypeScript**, and **Tailwind CSS**.

## Design concept

The site is framed as a piece of API documentation — a nod to the "REST API Development"
and "JWT Authentication" skills on the resume. Every section is labelled like an endpoint
(`GET /projects`, `POST /contact`), the hero renders as a live request/response console,
and the visual language (monospace labels, status chips, method badges) is pulled from
real developer tooling rather than a generic template.

- **Palette:** deep ink background (`#0B0F14`) with two purposeful accents — teal (`#45D0C0`)
  for read/GET actions and amber (`#F2B134`) for the write/POST contact form.
- **Type:** Space Grotesk (display), Inter (body copy), IBM Plex Mono (labels, code, badges).
- **Signature moment:** the animated JSON response panel in the hero.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Editing content

Every fact on the site — name, internships, projects, education, achievements, links —
lives in **`lib/data.ts`**. Edit that one file to update the whole site; no need to touch
components. It currently reflects only what's on the source resume.

A couple of things worth doing next:

- `lib/data.ts` → `codingProfiles` only lists GitHub because the resume doesn't include a
  LeetCode/Codeforces handle. Add one there if you have a public profile URL.
- `public/Aditya_Sharma_Resume.pdf` powers the "Download résumé" button — replace it if you
  update your résumé.

## AI Assistant (PING)

A floating assistant widget sits bottom-right on every page — click it to ask
questions about Aditya's projects, skills, experience, or how to get in touch.

**It works immediately, with zero setup.** By default it answers using a local,
rule-based responder (`lib/assistantKnowledge.ts`) that matches questions
against `lib/data.ts` — the same résumé data the rest of the site uses, so
answers can't drift from what's actually on the page.

**To upgrade to live LLM responses:**

1. Get a free key at [console.groq.com](https://console.groq.com)
2. Copy `.env.local.example` to `.env.local`
3. Paste your key in as `GROQ_API_KEY=...`
4. Restart the dev server

`app/api/assistant/route.ts` checks for that key on every request — if it's
present, PING calls Groq (`openai/gpt-oss-20b` by default; Groq periodically
retires model IDs, so check [console.groq.com/docs/models](https://console.groq.com/docs/models)
if that ever stops working). If the key is missing, or the API call fails for
any reason, it silently falls back to the local responder so the widget never
shows a broken state to a visitor.

The avatar is a CSS/SVG "holographic core" rather than a rendered character —
this environment doesn't have image generation available, so it couldn't
reproduce a photorealistic avatar. It reacts to three states (idle, thinking,
responding) via `components/AssistantAvatar.tsx`. To swap in a real image or
illustration instead: drop the file in `public/`, and replace the contents of
that component with an `<img>` or `next/image` element — the rest of the
widget (chat panel, quick replies, launcher button) doesn't need to change.

## Deploying

The project deploys as-is to [Vercel](https://vercel.com) (matches the stack already used
for the TaskFlow project) — push to a GitHub repo and import it in Vercel, or run:

```bash
npm run build
```

to verify a production build locally first.

## Structure

```
app/            Routes, layout, global styles, favicon
components/     Reusable, single-purpose UI components
lib/data.ts     All resume content — single source of truth
public/         Résumé PDF and static assets
```
=======
# aditya-portfolio
Creating my PORTFOLIO
>>>>>>> 79909dc18ff698f96f1b8376c11e20f74cd2ba02
