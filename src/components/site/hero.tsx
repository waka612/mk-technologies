import { ArrowRight } from "lucide-react";

import { brand } from "@/lib/site-content";

import { Cta } from "./cta";
import { GlassVisual } from "./glass-visual";
import "./animations.css";

export function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative isolate overflow-hidden px-4 pt-32 pb-20 sm:px-6 sm:pt-40 sm:pb-28"
    >
      <div aria-hidden className="hero-backdrop absolute inset-0 -z-10" />
      <div aria-hidden className="hero-aurora -top-24 right-[-8%] h-[34rem] w-[34rem] -z-10" />
      <div aria-hidden className="hero-aurora hero-aurora-alt top-[28%] left-[-18%] h-[28rem] w-[28rem] -z-10" />
      <span aria-hidden className="ambient-particle left-[12%] top-[26%]" />
      <span aria-hidden className="ambient-particle left-[48%] top-[18%] [animation-delay:1.8s]" />
      <span aria-hidden className="ambient-particle right-[14%] top-[42%] [animation-delay:3.2s]" />
      <span aria-hidden className="ambient-particle right-[38%] bottom-[18%] [animation-delay:2.4s]" />
      <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-10">
        <div className="min-w-0">
          <p className="eyebrow rise">{brand.eyebrow}</p>
          <h1
            id="hero-heading"
            className="rise rise-1 mt-6 font-display text-[2.5rem] leading-[1.05] font-semibold tracking-tight text-balance text-silver sm:text-6xl xl:text-7xl"
          >
            {brand.headline}
          </h1>
          <p className="rise rise-2 mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {brand.intro}
          </p>
          <div className="rise rise-3 mt-9 flex flex-col gap-3 sm:flex-row">
            <Cta href="#contact">
              Start a Project
              <ArrowRight className="size-4" aria-hidden />
            </Cta>
            <Cta href="#work" variant="glass">
              Explore Our Work
            </Cta>
          </div>
        </div>
        <div className="rise rise-2 px-4 sm:px-16 lg:px-0">
          <GlassVisual />
        </div>
      </div>
    </section>
  );
}
