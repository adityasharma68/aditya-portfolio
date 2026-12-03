import SectionShell from "./SectionShell";
import EndpointHeader from "./EndpointHeader";
import ScrollReveal from "./ScrollReveal";
import { experience } from "@/lib/data";

export default function Experience() {
  return (
    <SectionShell id="experience">
      <ScrollReveal>
        <EndpointHeader
          method="GET"
          path="/experience"
          title="Experience"
          description="Internships, in reverse-chronological order."
        />
      </ScrollReveal>

      <div className="space-y-6">
        {experience.map((job, i) => (
          <ScrollReveal key={job.company} delay={i * 90}>
            <div className="relative rounded-lg border border-line bg-panel/40 p-5 sm:p-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="font-display text-lg font-semibold text-text">
                    {job.role}
                  </h3>
                  <p className="font-mono text-sm text-teal">
                    {job.company} · {job.location}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  {job.current && (
                    <span className="rounded-full border border-teal/30 bg-teal/10 px-2.5 py-1 font-mono text-[11px] text-teal">
                      current
                    </span>
                  )}
                  <span className="whitespace-nowrap rounded-full border border-line px-2.5 py-1 font-mono text-[11px] text-muted">
                    {job.period}
                  </span>
                </div>
              </div>
              <ul className="mt-4 space-y-2">
                {job.points.map((point) => (
                  <li
                    key={point}
                    className="flex gap-2.5 text-[14.5px] leading-relaxed text-text/85"
                  >
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-muted" aria-hidden="true" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </SectionShell>
  );
}
