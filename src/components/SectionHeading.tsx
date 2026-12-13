import type { ReactNode } from "react";

export function SectionHeading({
  eyebrow,
  title,
  description,
  center = true,
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  center?: boolean;
}) {
  return (
    <div className={center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      {eyebrow && (
        <div
          className={
            center
              ? "inline-flex items-center gap-2 rounded-md border border-[rgba(6,182,212,0.26)] bg-[#0B1325] px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-primary"
              : "inline-flex items-center gap-2 rounded-md border border-[rgba(6,182,212,0.26)] bg-[#0B1325] px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-primary"
          }
        >
          <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />
          <span>{eyebrow}</span>
        </div>
      )}
      <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base text-muted-foreground leading-relaxed sm:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}
