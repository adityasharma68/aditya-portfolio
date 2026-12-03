import { ArrowDown, Download } from "lucide-react";
import { profile } from "@/lib/data";
import { StatusChip } from "./Badges";

const RESPONSE_LINES = [
  { key: "name", value: profile.name },
  { key: "role", value: profile.role },
  { key: "status", value: profile.status },
  { key: "stack", value: '["React", "Next.js", "Node.js", "Express"]', isArray: true },
  { key: "aiIntegration", value: "Groq API (Llama 3.1)" },
  { key: "availability", value: profile.availability },
];

export default function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-line px-6 pb-16 pt-14 md:px-14 md:pb-24 md:pt-20"
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-dot-grid bg-dot-grid opacity-40 [mask-image:radial-gradient(ellipse_60%_60%_at_50%_0%,black,transparent)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1.05fr,0.95fr] lg:items-center">
        {/* Left: real, readable content */}
        <div>
          <StatusChip status="200 OK · resume verified" />

          <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.08] text-text sm:text-5xl">
            {profile.name}
          </h1>
          <p className="mt-3 font-mono text-sm text-teal sm:text-base">
            {profile.role} · {profile.status}
          </p>
          <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-muted sm:text-base">
            {profile.tagline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-md bg-teal px-5 py-2.5 font-mono text-sm font-medium text-ink transition-transform hover:-translate-y-0.5 hover:brightness-110"
            >
              View projects
              <ArrowDown size={14} />
            </a>
            <a
              href={profile.resumeFile}
              download
              className="inline-flex items-center gap-2 rounded-md border border-line px-5 py-2.5 font-mono text-sm font-medium text-text transition-colors hover:border-amber/50 hover:text-amber"
            >
              Download résumé
              <Download size={14} />
            </a>
          </div>

          <dl className="mt-10 grid max-w-md grid-cols-3 gap-4 border-t border-line pt-6">
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-wider text-muted">
                Internships
              </dt>
              <dd className="mt-1 font-display text-2xl font-semibold text-text">2</dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-wider text-muted">
                Projects shipped
              </dt>
              <dd className="mt-1 font-display text-2xl font-semibold text-text">4</dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-wider text-muted">
                Hackathon podiums
              </dt>
              <dd className="mt-1 font-display text-2xl font-semibold text-text">2</dd>
            </div>
          </dl>
        </div>

        {/* Right: signature console panel */}
        <div className="rounded-xl border border-line bg-panel shadow-[0_0_0_1px_rgba(69,208,192,0.04)]">
          <div className="flex items-center gap-1.5 border-b border-line px-4 py-3">
            <span className="h-2.5 w-2.5 rounded-full bg-line" aria-hidden="true" />
            <span className="h-2.5 w-2.5 rounded-full bg-line" aria-hidden="true" />
            <span className="h-2.5 w-2.5 rounded-full bg-line" aria-hidden="true" />
            <span className="ml-3 font-mono text-[11px] text-muted">request.http</span>
          </div>

          <div className="space-y-0.5 px-5 py-5 font-mono text-[12.5px] leading-relaxed sm:text-[13px]">
            <p className="text-text">
              <span className="text-teal">GET</span> /aditya-sharma HTTP/1.1
            </p>
            <p className="text-muted">Host: portfolio.dev</p>
            <p className="text-muted">
              Authorization: Bearer aditya.full-stack.dev
            </p>

            <div className="my-3 border-t border-dashed border-line" />

            <p
              className="opacity-0 animate-fade-up text-teal"
              style={{ animationDelay: "80ms" }}
            >
              HTTP/1.1 200 OK
            </p>
            <p
              className="opacity-0 animate-fade-up text-muted"
              style={{ animationDelay: "160ms" }}
            >
              Content-Type: application/json
            </p>
            <p
              className="opacity-0 animate-fade-up text-muted"
              style={{ animationDelay: "240ms" }}
            >
              X-Powered-By: Next.js, Tailwind CSS
            </p>

            <p
              className="opacity-0 animate-fade-up pt-2 text-text"
              style={{ animationDelay: "320ms" }}
            >
              {"{"}
            </p>
            {RESPONSE_LINES.map((line, i) => (
              <p
                key={line.key}
                className="opacity-0 animate-fade-up pl-4 text-text"
                style={{ animationDelay: `${400 + i * 90}ms` }}
              >
                <span className="json-key">&quot;{line.key}&quot;</span>
                <span className="json-punct">: </span>
                {line.isArray ? (
                  <span className="text-text">{line.value}</span>
                ) : (
                  <span className="json-string">&quot;{line.value}&quot;</span>
                )}
                {i < RESPONSE_LINES.length - 1 && (
                  <span className="json-punct">,</span>
                )}
              </p>
            ))}
            <p
              className="opacity-0 animate-fade-up text-text"
              style={{ animationDelay: `${400 + RESPONSE_LINES.length * 90 + 80}ms` }}
            >
              {"}"}
              <span className="ml-1 inline-block h-[13px] w-[7px] translate-y-[2px] animate-blink bg-teal align-middle" />
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
