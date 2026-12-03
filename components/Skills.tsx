import SectionShell from "./SectionShell";
import EndpointHeader from "./EndpointHeader";
import ScrollReveal from "./ScrollReveal";
import { skills } from "@/lib/data";

export default function Skills() {
  const categories = Object.entries(skills);

  return (
    <SectionShell id="skills">
      <ScrollReveal>
        <EndpointHeader
          method="GET"
          path="/skills"
          title="Skills"
          description="Technologies used in production, on projects, and in coursework."
        />
      </ScrollReveal>

      <div className="grid gap-6 sm:grid-cols-2">
        {categories.map(([category, items], i) => (
          <ScrollReveal key={category} delay={i * 60}>
            <div className="rounded-lg border border-line bg-panel/40 p-5">
              <h3 className="font-mono text-[11px] uppercase tracking-wider text-teal">
                {category}
              </h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {items.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-md border border-line bg-panel px-2.5 py-1 font-mono text-[12.5px] text-text/90 transition-colors hover:border-teal/40 hover:text-teal"
                  >
                    {skill}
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
