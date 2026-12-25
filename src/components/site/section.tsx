import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type SectionProps = {
  id: string;
  eyebrow: string;
  title: ReactNode;
  description?: string;
  children: ReactNode;
  className?: string;
};

export function Section({ id, eyebrow, title, description, children, className }: SectionProps) {
  const headingId = `${id}-heading`;
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={cn("relative isolate scroll-mt-24 px-4 py-20 sm:px-6 sm:py-28", className)}
    >
      <div aria-hidden className="section-ambient pointer-events-none absolute inset-0 -z-10">
        <div className="caustics" />
      </div>
      <div className="mx-auto max-w-6xl">
        <header className="reveal max-w-2xl">
          <p className="eyebrow">{eyebrow}</p>
          <h2
            id={headingId}
            className="mt-4 font-display text-3xl leading-tight font-semibold tracking-tight text-balance text-silver sm:text-4xl lg:text-5xl"
          >
            {title}
          </h2>
          {description ? (
            <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
              {description}
            </p>
          ) : null}
        </header>
        <div className="mt-12 sm:mt-16">{children}</div>
      </div>
    </section>
  );
}
