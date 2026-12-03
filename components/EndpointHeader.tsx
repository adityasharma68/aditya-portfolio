import { MethodBadge } from "./Badges";

export default function EndpointHeader({
  method,
  path,
  title,
  description,
}: {
  method: "GET" | "POST";
  path: string;
  title: string;
  description: string;
}) {
  return (
    <div className="mb-9 md:mb-11">
      <div className="flex flex-wrap items-center gap-3 font-mono text-sm">
        <MethodBadge method={method} />
        <span className="text-muted">{path}</span>
      </div>
      <h2 className="mt-3 font-display text-3xl font-semibold text-text md:text-4xl">
        {title}
      </h2>
      <p className="mt-2.5 max-w-2xl text-[15px] leading-relaxed text-muted md:text-base">
        {description}
      </p>
    </div>
  );
}
