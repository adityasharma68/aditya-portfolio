import { ExternalLink } from "lucide-react";
import { MethodBadge, StatusChip } from "./Badges";
import type { projects } from "@/lib/data";

type Project = (typeof projects)[number];

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group rounded-lg border border-line bg-panel/40 p-5 transition-colors hover:border-teal/30 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <MethodBadge method={project.method as "GET"} />
          <span className="font-mono text-xs text-muted">
            /projects/{project.slug}
          </span>
        </div>
        <StatusChip status={project.status} />
      </div>

      <h3 className="mt-3 font-display text-xl font-semibold text-text">
        {project.name}
      </h3>
      <p className="font-mono text-[13px] text-teal">{project.tagline}</p>

      <p className="mt-3 text-[14.5px] leading-relaxed text-text/85">
        {project.description}
      </p>

      <ul className="mt-3 space-y-1.5">
        {project.points.map((point) => (
          <li
            key={point}
            className="flex gap-2.5 text-[13.5px] leading-relaxed text-muted"
          >
            <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-muted" aria-hidden="true" />
            {point}
          </li>
        ))}
      </ul>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {project.stack.map((tech) => (
          <span
            key={tech}
            className="rounded border border-line px-2 py-0.5 font-mono text-[11px] text-muted"
          >
            {tech}
          </span>
        ))}
      </div>

      {project.link && (
        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center gap-1.5 font-mono text-[13px] text-teal hover:underline"
        >
          {project.linkLabel}
          <ExternalLink size={13} />
        </a>
      )}
    </article>
  );
}
