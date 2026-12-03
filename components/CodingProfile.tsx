import { ArrowUpRight, Github } from "lucide-react";
import SectionShell from "./SectionShell";
import EndpointHeader from "./EndpointHeader";
import ScrollReveal from "./ScrollReveal";
import { codingProfiles } from "@/lib/data";

export default function CodingProfile() {
  return (
    <SectionShell id="coding">
      <ScrollReveal>
        <EndpointHeader
          method="GET"
          path="/coding"
          title="Coding Profile"
          description="Where the commits live."
        />
      </ScrollReveal>

      <div className="grid gap-4 sm:grid-cols-2">
        {codingProfiles.map((item, i) => (
          <ScrollReveal key={item.platform} delay={i * 80}>
            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-4 rounded-lg border border-line bg-panel/40 p-5 transition-colors hover:border-teal/40"
            >
              <div className="flex items-center gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-line bg-panel text-text group-hover:text-teal">
                  <Github size={18} />
                </span>
                <div>
                  <h3 className="font-display text-base font-semibold text-text">
                    {item.platform}
                  </h3>
                  <p className="font-mono text-[12.5px] text-muted">
                    @{item.handle}
                  </p>
                  <p className="mt-0.5 text-[13px] text-text/70">
                    {item.detail}
                  </p>
                </div>
              </div>
              <ArrowUpRight
                size={16}
                className="shrink-0 text-muted transition-colors group-hover:text-teal"
              />
            </a>
          </ScrollReveal>
        ))}
      </div>
    </SectionShell>
  );
}
