import { ArrowUpRight } from "lucide-react";

import { selectedWork } from "@/lib/site-content";

import { Cta } from "./cta";
import { Section } from "./section";

export function Work() {
  return (
    <Section id="work" eyebrow="Selected Work" title="Real work, described as it happened.">
      <article className="reveal glass glass-interactive overflow-hidden rounded-[2rem]">
        <div className="grid lg:grid-cols-2">
          <div className="relative flex min-h-64 items-end overflow-hidden border-b border-border p-6 sm:p-10 lg:min-h-full lg:border-r lg:border-b-0">
            <div aria-hidden className="work-backdrop absolute inset-0" />
            <div className="relative min-w-0">
              <p className="font-mono text-xs tracking-[0.3em] text-primary-glow">CASE 01</p>
              <h3 className="mt-4 font-display text-4xl leading-none font-semibold tracking-tight text-silver sm:text-6xl">
                {selectedWork.name}
              </h3>
              <p className="mt-4 truncate font-mono text-sm text-muted-foreground">
                {selectedWork.displayUrl}
              </p>
            </div>
          </div>

          <div className="p-6 sm:p-10">
            <p className="text-base leading-relaxed text-foreground sm:text-lg">
              {selectedWork.summary}
            </p>
            <dl className="mt-8 divide-y divide-border border-y border-border">
              {selectedWork.facts.map((fact) => (
                <div key={fact.label} className="grid gap-1 py-3.5 sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-4">
                  <dt className="font-mono text-xs tracking-[0.2em] text-muted-foreground uppercase">
                    {fact.label}
                  </dt>
                  <dd className="text-sm text-foreground sm:text-base">{fact.value}</dd>
                </div>
              ))}
            </dl>
            <Cta
              href={selectedWork.url}
              target="_blank"
              rel="noopener noreferrer"
              variant="glass"
              className="mt-8"
            >
              Visit {selectedWork.displayUrl}
              <ArrowUpRight className="size-4" aria-hidden />
              <span className="sr-only">(opens in a new tab)</span>
            </Cta>
          </div>
        </div>
      </article>
    </Section>
  );
}
