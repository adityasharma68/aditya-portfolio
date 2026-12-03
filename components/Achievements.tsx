import { Trophy } from "lucide-react";
import SectionShell from "./SectionShell";
import EndpointHeader from "./EndpointHeader";
import ScrollReveal from "./ScrollReveal";
import { StatusChip } from "./Badges";
import { achievements } from "@/lib/data";

export default function Achievements() {
  return (
    <SectionShell id="achievements">
      <ScrollReveal>
        <EndpointHeader
          method="GET"
          path="/achievements"
          title="Achievements"
          description="Hackathon results from Shobhit University."
        />
      </ScrollReveal>

      <div className="grid gap-4 sm:grid-cols-2">
        {achievements.map((item, i) => (
          <ScrollReveal key={item.title} delay={i * 80}>
            <div className="flex items-start gap-4 rounded-lg border border-line bg-panel/40 p-5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-amber/30 bg-amber/10 text-amber">
                <Trophy size={18} />
              </span>
              <div>
                <h3 className="font-display text-base font-semibold text-text">
                  {item.title}
                </h3>
                <p className="mt-0.5 font-mono text-[12.5px] text-muted">
                  {item.org}
                </p>
                <p className="mt-1 text-[13.5px] text-text/80">{item.detail}</p>
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>

      <ScrollReveal delay={180} className="mt-5">
        <StatusChip status="201 Created · new placements, twice" />
      </ScrollReveal>
    </SectionShell>
  );
}
