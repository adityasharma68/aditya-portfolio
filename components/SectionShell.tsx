import type { ReactNode } from "react";

export default function SectionShell({
  id,
  children,
  className = "",
}: {
  id: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      id={id}
      className={`scroll-mt-24 border-t border-line px-6 py-16 md:px-14 md:py-24 ${className}`}
    >
      <div className="mx-auto max-w-4xl">{children}</div>
    </section>
  );
}
