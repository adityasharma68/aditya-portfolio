import SectionShell from "./SectionShell";
import EndpointHeader from "./EndpointHeader";
import ScrollReveal from "./ScrollReveal";
import { profile } from "@/lib/data";

export default function About() {
  return (
    <SectionShell id="about">
      <ScrollReveal>
        <EndpointHeader
          method="GET"
          path="/about"
          title="About"
          description="Who's behind the code."
        />
      </ScrollReveal>
      <ScrollReveal delay={80}>
        <p className="max-w-2xl text-[15px] leading-relaxed text-text/90 sm:text-base">
          {profile.summary}
        </p>
      </ScrollReveal>
    </SectionShell>
  );
}
