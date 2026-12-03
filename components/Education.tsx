import SectionShell from "./SectionShell";
import EndpointHeader from "./EndpointHeader";
import ScrollReveal from "./ScrollReveal";
import { education } from "@/lib/data";

export default function Education() {
  return (
    <SectionShell id="education">
      <ScrollReveal>
        <EndpointHeader
          method="GET"
          path="/education"
          title="Education"
          description="Academic record, most recent first."
        />
      </ScrollReveal>

      <ol className="space-y-0">
        {education.map((entry, i) => (
          <ScrollReveal key={entry.school} delay={i * 70}>
            <li className="relative flex gap-4 border-l border-line py-4 pl-6 last:pb-0">
              <span
                className="absolute -left-[5px] top-[22px] h-2.5 w-2.5 rounded-full border-2 border-ink bg-teal"
                aria-hidden="true"
              />
              <div className="flex-1">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="font-display text-lg font-semibold text-text">
                    {entry.school}
                  </h3>
                  <span className="font-mono text-xs text-muted">
                    {entry.period}
                  </span>
                </div>
                <p className="mt-1 font-mono text-[13px] text-teal">
                  {entry.credential}
                </p>
                {entry.detail && (
                  <p className="mt-1 text-[13.5px] text-muted">{entry.detail}</p>
                )}
              </div>
            </li>
          </ScrollReveal>
        ))}
      </ol>
    </SectionShell>
  );
}
