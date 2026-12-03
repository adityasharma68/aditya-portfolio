// ---------------------------------------------------------------------------
// Comprehensive local knowledge & retrieval engine for MORGAN.
// Trained directly on every section of Aditya Sharma's resume in lib/data.ts
// so MORGAN can answer specific or broad resume questions even without an API key.
//
// When GROQ_API_KEY is set (see app/api/assistant/route.ts), MORGAN upgrades
// to live LLM responses and this file serves as the instant fallback.
// ---------------------------------------------------------------------------

import {
  profile,
  skills,
  projects,
  experience,
  education,
  achievements,
  codingProfiles,
} from "./data";

export interface AssistantReply {
  content: string;
  action?: { label: string; href: string };
}

interface Rule {
  test: (q: string) => boolean;
  reply: (q: string) => AssistantReply;
}

const includesAny = (q: string, words: string[]) =>
  words.some((w) => q.includes(w));

const buzytech = experience[0];
const cyberCore = experience[1];
const taskFlow = projects.find((p) => p.slug === "taskflow")!;
const taxEase = projects.find((p) => p.slug === "taxease")!;
const lostFound = projects.find((p) => p.slug === "lost-and-found")!;
const studentMgmt = projects.find((p) => p.slug === "student-management-system")!;

const rules: Rule[] = [
  // Greetings
  {
    test: (q) => /^(hi|hey|hello|yo|good morning|good afternoon|good evening)\b/.test(q) && q.length < 30,
    reply: () => ({
      content:
        "Hello! I'm MORGAN, Aditya Sharma's AI portfolio assistant. Ask me anything about his internships (Buzytech, Cyber Core), projects (TaskFlow, TaxEase, Hackathon builds), skills, education, achievements, or contact details.",
    }),
  },

  // Who is MORGAN vs Capabilities
  {
    test: (q) =>
      includesAny(q, ["what can you do", "help me", "how can you help", "capabilities"]),
    reply: () => ({
      content:
        "I can answer any question about Aditya's résumé — his internships at Buzytech and Cyber Core, projects like TaskFlow and TaxEase, technical skills, hackathon wins, education, and contact links — or summarize why he's a strong fit for Full-Stack, Next.js, or MERN roles.",
    }),
  },
  {
    test: (q) =>
      includesAny(q, ["who are you", "what are you", "your name", "about morgan"]),
    reply: () => ({
      content:
        "I'm MORGAN, Aditya Sharma's embedded AI portfolio assistant. I'm trained on his complete résumé — feel free to ask me about any internship, project, skill, hackathon win, or degree!",
    }),
  },

  // Elevator pitch / Role fit / Recruiter questions
  {
    test: (q) =>
      includesAny(q, ["pitch", "recruiter", "30 second", "strength", "strongest", "best project", "fit for", "sde", "software engineer", "mern"]),
    reply: () => ({
      content: `Aditya is a B.Tech CS graduate from Shobhit University (2022–2026) with two production internships — currently Software Intern at ${buzytech.company} (Next.js App Router, React, TypeScript, Tailwind CSS) and previously Full Stack Development Intern at ${cyberCore.company} (React, Node.js, Express). He has shipped live AI-integrated software (TaskFlow using Groq Llama 3.1, JWT, MVC on Vercel & Render) and placed 1st (2025) & 2nd (2024) in university hackathons against 50+ teams.`,
      action: { label: "Download Resume (.PDF)", href: profile.resumeFile },
    }),
  },

  // Interview questions based on his resume
  {
    test: (q) => includesAny(q, ["interview", "ask him", "question to ask"]),
    reply: () => ({
      content:
        "Great interview topics from Aditya's résumé: (1) How he implemented JWT authentication & user-specific task isolation with Groq Llama 3.1 in TaskFlow; (2) Designing role-based workflows (Admin, Accountant, Client) in TaxEase; (3) Building reusable Next.js App Router components like FeaturesTabSection at Buzytech; and (4) PostgreSQL schema design for his 1st-place Student Management System.",
    }),
  },

  // Full overview / Why hire / Tell me everything
  {
    test: (q) =>
      includesAny(q, [
        "everything",
        "full resume",
        "overview",
        "why hire",
        "why should we hire",
        "introduce aditya",
        "tell me about aditya",
        "who is aditya",
        "summary",
        "profile",
        "about him",
      ]),
    reply: () => ({
      content: `${profile.summary} He has completed 2 internships (${buzytech.company} & ${cyberCore.company}), shipped 4 projects (including live AI app TaskFlow), and won 1st & 2nd place in university hackathons (50+ teams each).`,
      action: { label: "Download Resume (.PDF)", href: profile.resumeFile },
    }),
  },

  // Specific Experience: Buzytech
  {
    test: (q) =>
      includesAny(q, [
        "buzytech",
        "noida",
        "current job",
        "current internship",
        "featurestab",
        "404",
        "terms of use",
        "app router",
        "tailwind",
      ]),
    reply: () => ({
      content: `At ${buzytech.company} (${buzytech.location}, ${buzytech.period}), Aditya works as a ${buzytech.role}. ${buzytech.points.join(" ")}`,
    }),
  },

  // Specific Experience: Cyber Core Technologies
  {
    test: (q) =>
      includesAny(q, [
        "cyber core",
        "cybercore",
        "mohali",
        "previous internship",
        "first internship",
        "agile",
        "code review",
      ]),
    reply: () => ({
      content: `At ${cyberCore.company} (${cyberCore.location}, ${cyberCore.period}), Aditya worked as a ${cyberCore.role}. ${cyberCore.points.join(" ")}`,
    }),
  },

  // General Experience
  {
    test: (q) =>
      includesAny(q, ["experience", "internship", "intern", "work history", "career", "job"]),
    reply: () => ({
      content: `Aditya has 2 internships: (1) ${buzytech.role} at ${buzytech.company}, ${buzytech.location} (${buzytech.period}) working with Next.js App Router, React.js, TypeScript, and Tailwind CSS; and (2) ${cyberCore.role} at ${cyberCore.company}, ${cyberCore.location} (${cyberCore.period}) building React.js, Node.js, and Express.js apps.`,
    }),
  },

  // Specific Project: TaskFlow
  {
    test: (q) =>
      includesAny(q, ["taskflow", "task flow", "task management", "vercel", "render", "crud", "live link", "live demo"]),
    reply: () => ({
      content: `${taskFlow.name} (${taskFlow.tagline}): ${taskFlow.description} ${taskFlow.points.join(" ")} Live at ${taskFlow.linkLabel}.`,
      action: taskFlow.link ? { label: "Open TaskFlow Live", href: taskFlow.link } : undefined,
    }),
  },

  // Specific Project: TaxEase
  {
    test: (q) =>
      includesAny(q, ["taxease", "tax ease", "tax", "compliance", "accountant", "role-based", "role based", "filing"]),
    reply: () => ({
      content: `${taxEase.name} (${taxEase.tagline}): ${taxEase.description} ${taxEase.points.join(" ")}`,
    }),
  },

  // Specific Project: Lost and Found System
  {
    test: (q) =>
      includesAny(q, ["lost and found", "lost & found", "2024", "2nd place", "second place"]),
    reply: () => ({
      content: `${lostFound.name} (${lostFound.tagline}): ${lostFound.description} ${lostFound.points.join(" ")}`,
    }),
  },

  // Specific Project: Student Management System
  {
    test: (q) =>
      includesAny(q, ["student management", "2025", "1st place", "first place"]),
    reply: () => ({
      content: `${studentMgmt.name} (${studentMgmt.tagline}): ${studentMgmt.description} ${studentMgmt.points.join(" ")}`,
    }),
  },

  // All Projects
  {
    test: (q) => includesAny(q, ["project", "built", "build", "portfolio", "work sample"]),
    reply: () => ({
      content: `Aditya has built ${projects.length} major projects: (1) ${taskFlow.name} — AI task manager with Groq Llama 3.1 & JWT (live on Vercel/Render); (2) ${taxEase.name} — role-based tax & compliance system; (3) ${lostFound.name} — 2nd Place in Hackathon 2024; and (4) ${studentMgmt.name} — 1st Place in Hackathon 2025.`,
      action: taskFlow.link ? { label: "Open TaskFlow Live", href: taskFlow.link } : undefined,
    }),
  },

  // AI Integration / Groq / Llama
  {
    test: (q) =>
      includesAny(q, ["groq", "llama", "ai integration", "artificial intelligence", "llm", "genai"]),
    reply: () => ({
      content:
        "Aditya has hands-on AI integration experience using the Groq API (Llama 3.1), which he integrated into TaskFlow to generate AI-powered task suggestions alongside JWT authentication and MVC architecture.",
      action: taskFlow.link ? { label: "Open TaskFlow Live", href: taskFlow.link } : undefined,
    }),
  },

  // Specific Skill Categories: Databases
  {
    test: (q) => includesAny(q, ["database", "sql", "mysql", "postgres", "postgresql", "mongodb", "mongo"]),
    reply: () => ({
      content: `Aditya works with ${skills["Databases"].join(", ")}. For example, he assisted in PostgreSQL database design and architecture for the 1st-place Student Management System, and used relational & document databases across TaxEase and full-stack projects.`,
    }),
  },

  // Specific Skill Categories: Tools & Cloud
  {
    test: (q) => includesAny(q, ["tool", "platform", "cloud", "aws", "amplify", "deploy", "git", "github"]),
    reply: () => ({
      content: `Aditya's Tools & Platforms include ${skills["Tools & Platforms"].join(", ")}. He deployed TaskFlow using Vercel and Render, and collaborates regularly using Git and GitHub.`,
      action: { label: "Open GitHub", href: profile.githubUrl },
    }),
  },

  // Specific Skill Categories: Core Concepts
  {
    test: (q) => includesAny(q, ["concept", "dsa", "data structure", "mvc", "testing", "debug", "architecture"]),
    reply: () => ({
      content: `Core engineering concepts on Aditya's résumé: ${skills["Core Concepts"].join(", ")}. He applied MVC architecture in TaskFlow and contributed to system architecture, testing, and debugging across both internships and hackathon projects.`,
    }),
  },

  // Specific Languages & Frameworks
  {
    test: (q) =>
      includesAny(q, [
        "skill",
        "tech stack",
        "technologies",
        "stack",
        "react",
        "next",
        "node",
        "express",
        "typescript",
        "javascript",
        "jwt",
        "rest",
        "api",
        "frontend",
        "backend",
        "full stack",
        "full-stack",
      ]),
    reply: () => ({
      content: `Languages & Frameworks: ${skills["Languages & Frameworks"].join(", ")}. Databases: ${skills["Databases"].join(", ")}. Tools & Platforms: ${skills["Tools & Platforms"].join(", ")}. Core Concepts: ${skills["Core Concepts"].join(", ")}. AI Integration: ${skills["AI Integration"].join(", ")}.`,
    }),
  },

  // Education (including Class X / XII / Shobhit University)
  {
    test: (q) =>
      includesAny(q, [
        "education",
        "university",
        "college",
        "degree",
        "b.tech",
        "btech",
        "shobhit",
        "gangoh",
        "school",
        "silver oak",
        "spm dav",
        "dav",
        "class 12",
        "class xii",
        "class 10",
        "class x",
        "12th",
        "10th",
        "cbse",
        "study",
        "graduate",
        "coursework",
      ]),
    reply: () => ({
      content: `Aditya's education: (1) ${education[0].school} — ${education[0].credential} (${education[0].period}, ${education[0].detail}); (2) ${education[1].school} — ${education[1].credential} (${education[1].period}); (3) ${education[2].school} — ${education[2].credential} (${education[2].period}).`,
    }),
  },

  // Achievements & Hackathons
  {
    test: (q) =>
      includesAny(q, ["achievement", "hackathon", "award", "won", "win", "prize", "podium", "competition", "teams"]),
    reply: () => ({
      content: `Aditya won ${achievements[0].title} at ${achievements[0].org} (${achievements[0].detail}) and ${achievements[1].title} at ${achievements[1].org} (${achievements[1].detail}).`,
    }),
  },

  // Contact Details: Phone / Email / LinkedIn / GitHub
  {
    test: (q) => includesAny(q, ["phone", "mobile", "number", "call", "whatsapp"]),
    reply: () => ({
      content: `Aditya's phone number is ${profile.phone}, and his email is ${profile.email}.`,
      action: { label: "Email Aditya", href: `mailto:${profile.email}` },
    }),
  },
  {
    test: (q) => includesAny(q, ["email", "mail", "gmail"]),
    reply: () => ({
      content: `You can email Aditya directly at ${profile.email} or call ${profile.phone}.`,
      action: { label: "Send Email", href: `mailto:${profile.email}` },
    }),
  },
  {
    test: (q) => includesAny(q, ["linkedin"]),
    reply: () => ({
      content: `Aditya's LinkedIn profile is ${profile.linkedin}.`,
      action: { label: "Open LinkedIn", href: profile.linkedinUrl },
    }),
  },
  {
    test: (q) => includesAny(q, ["github", "code", "repo", "repository"]),
    reply: () => ({
      content: `Aditya's GitHub profile is ${profile.github} (${codingProfiles[0].detail}).`,
      action: { label: "Open GitHub", href: profile.githubUrl },
    }),
  },
  {
    test: (q) =>
      includesAny(q, ["contact", "reach", "hire", "available", "open to work", "opportunit", "location", "india"]),
    reply: () => ({
      content: `${profile.availability} (${profile.location}). Reach him at ${profile.email}, ${profile.phone}, LinkedIn (${profile.linkedin}), or GitHub (${profile.github}).`,
      action: { label: "Send Email", href: `mailto:${profile.email}` },
    }),
  },

  // Resume download
  {
    test: (q) => includesAny(q, ["resume", "cv", "pdf", "download"]),
    reply: () => ({
      content: "You can download Aditya Sharma's full PDF résumé directly using the link below.",
      action: { label: "Download Resume (.PDF)", href: profile.resumeFile },
    }),
  },

  // Polite / Playful closings
  {
    test: (q) => includesAny(q, ["thank", "thanks", "cool", "awesome", "nice", "great"]),
    reply: () => ({
      content:
        "You're welcome! Let me know if you'd like details on any of Aditya's internships, projects, skills, or contact links.",
    }),
  },
];

// Fallback keyword search across every resume record if no explicit rule matched
function searchResumeFacts(q: string): AssistantReply | null {
  const tokens = q
    .split(/[^a-z0-9.+]+/)
    .filter((t) => t.length >= 2);
  if (tokens.length === 0) return null;

  const entries: { text: string; action?: { label: string; href: string } }[] = [
    {
      text: `${profile.name} (${profile.role}, ${profile.status}): ${profile.summary}`,
    },
    ...experience.map((e) => ({
      text: `${e.role} at ${e.company}, ${e.location} (${e.period}): ${e.points.join(" ")}`,
    })),
    ...projects.map((p) => ({
      text: `${p.name} (${p.tagline}): ${p.description} Stack: ${p.stack.join(", ")}. ${p.points.join(" ")}`,
      action: p.link ? { label: `Open ${p.name}`, href: p.link } : undefined,
    })),
    {
      text: `Technical Skills — Languages & Frameworks: ${skills["Languages & Frameworks"].join(", ")}. Databases: ${skills["Databases"].join(", ")}. Tools & Platforms: ${skills["Tools & Platforms"].join(", ")}. Core Concepts: ${skills["Core Concepts"].join(", ")}. AI Integration: ${skills["AI Integration"].join(", ")}.`,
    },
    ...education.map((ed) => ({
      text: `Education: ${ed.school} — ${ed.credential} (${ed.period})${ed.detail ? `, ${ed.detail}` : ""}.`,
    })),
    ...achievements.map((a) => ({
      text: `Achievement: ${a.title} at ${a.org} (${a.detail}).`,
    })),
    {
      text: `Contact: Email ${profile.email}, Phone ${profile.phone}, LinkedIn ${profile.linkedin}, GitHub ${profile.github}.`,
      action: { label: "Send Email", href: `mailto:${profile.email}` },
    },
  ];

  let best: (typeof entries)[number] | null = null;
  let bestScore = 0;

  for (const entry of entries) {
    const lower = entry.text.toLowerCase();
    const score = tokens.reduce(
      (acc, tok) => acc + (lower.includes(tok) ? 1 : 0),
      0
    );
    if (score > bestScore) {
      bestScore = score;
      best = entry;
    }
  }

  if (best && bestScore > 0) {
    return { content: best.text, action: best.action };
  }
  return null;
}

const fallback = (): AssistantReply => ({
  content:
    "I'm MORGAN, trained on Aditya Sharma's complete résumé. Ask me about his internships (Buzytech, Cyber Core), projects (TaskFlow, TaxEase, Lost and Found, Student Management System), skills, education (Shobhit University, Silver Oak, SPM DAV), hackathon wins, or contact details.",
});

export function getLocalReply(question: string): AssistantReply {
  const q = question.toLowerCase().trim();
  const rule = rules.find((r) => r.test(q));
  if (rule) return rule.reply(q);
  const searched = searchResumeFacts(q);
  return searched ?? fallback();
}
