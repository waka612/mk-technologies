import { Briefcase, Images, type LucideIcon, RefreshCw, Rocket, UtensilsCrossed } from "lucide-react";

import { services } from "@/lib/site-content";
import { cn } from "@/lib/utils";

import { Section } from "./section";

const icons: LucideIcon[] = [Briefcase, UtensilsCrossed, Images, Rocket, RefreshCw];

export function Services() {
  return (
    <Section
      id="services"
      eyebrow="Services"
      title="Websites, built for the business behind them."
      description="Five things we do, and do properly."
    >
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
        {services.map((service, index) => {
          const Icon = icons[index] ?? Briefcase;
          return (
            <li
              key={service.title}
              className={cn(
                "reveal glass glass-interactive group relative overflow-hidden rounded-3xl p-6 transition-colors duration-500 hover:border-primary/50 sm:p-8",
                index < 2 ? "lg:col-span-3" : "lg:col-span-2",
                index === 4 && "sm:col-span-2",
              )}
            >
              <div
                aria-hidden
                className="absolute -top-16 -right-16 size-40 rounded-full bg-primary/20 opacity-0 blur-3xl transition-opacity duration-700 group-hover:opacity-100"
              />
              <div className="flex items-center justify-between">
                <span className="inline-flex size-11 items-center justify-center rounded-2xl border border-border bg-accent text-primary-glow">
                  <Icon className="size-5" aria-hidden />
                </span>
                <span aria-hidden className="font-mono text-xs tracking-[0.3em] text-muted-foreground">
                  0{index + 1}
                </span>
              </div>
              <h3 className="mt-8 font-display text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                {service.title}
              </h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">{service.description}</p>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
