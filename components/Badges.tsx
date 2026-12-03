export function MethodBadge({ method }: { method: "GET" | "POST" }) {
  const isGet = method === "GET";
  return (
    <span
      className={`inline-flex items-center rounded px-2 py-0.5 font-mono text-xs font-semibold tracking-wide ${
        isGet
          ? "border border-teal/30 bg-teal/10 text-teal"
          : "border border-amber/30 bg-amber/10 text-amber"
      }`}
    >
      {method}
    </span>
  );
}

export function StatusChip({ status }: { status: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-line px-2.5 py-1 font-mono text-[11px] text-muted">
      <span className="h-1.5 w-1.5 rounded-full bg-teal" aria-hidden="true" />
      {status}
    </span>
  );
}
