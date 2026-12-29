import { ArrowRight, Sparkles } from "lucide-react";

import { brand } from "@/lib/site-content";

import { Cta } from "./cta";
import { GlassVisual } from "./glass-visual";
import "./animations.css";

export function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="hero-stage relative isolate overflow-hidden px-4 pt-32 pb-20 sm:px-6 sm:pt-40 sm:pb-28"
    >
      <div aria-hidden className="hero-backdrop absolute inset-0 -z-20" />
      {/* Scroll parallax: grid (back), light and orbits (mid), particles (front) */}
      <div aria-hidden className="hero-grid parallax-hero parallax-back absolute inset-0 -z-10" />
      <div aria-hidden className="parallax-hero parallax-mid pointer-events-none absolute inset-0 -z-10">
        <div className="hero-aurora hero-aurora-main -top-32 right-[-8%] h-[38rem] w-[38rem]" />
        <div className="hero-aurora hero-aurora-alt top-[30%] left-[-20%] h-[32rem] w-[32rem]" />
        <div className="hero-orbit hero-orbit-one" />
        <div className="hero-orbit hero-orbit-two" />
      </div>
      <div aria-hidden className="hero-scanline -z-10" />
      <div aria-hidden className="parallax-hero parallax-front pointer-events-none absolute inset-0">
        <span className="ambient-particle left-[9%] top-[24%]" />
        <span className="ambient-particle left-[42%] top-[16%] [animation-delay:1.8s]" />
        <span className="ambient-particle right-[12%] top-[32%] [animation-delay:3.2s]" />
        <span className="ambient-particle right-[36%] bottom-[14%] [animation-delay:2.4s]" />
        <span className="ambient-particle left-[24%] bottom-[20%] [animation-delay:4s]" />
      </div>

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 lg:min-h-[590px] lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:gap-8">
        <div className="relative z-10 min-w-0">
          <div className="hero-status rise inline-flex items-center gap-2 rounded-full px-3 py-2 font-mono text-[0.62rem] tracking-[0.2em] text-primary-glow sm:text-xs">
            <span className="hero-status-dot" />
            WEBSITES FOR YOUR BUSINESS
            <Sparkles className="ml-1 size-3.5" aria-hidden />
          </div>
          <p className="eyebrow rise mt-8">{brand.eyebrow}</p>
          <h1
            id="hero-heading"
            className="rise rise-1 mt-5 max-w-3xl font-display text-[2.8rem] leading-[1.02] font-semibold tracking-[-0.055em] text-balance text-chrome sm:text-6xl xl:text-[4.65rem]"
          >
            {brand.headline}
          </h1>
          <p className="rise rise-2 mt-7 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {brand.intro}
          </p>
          <div className="rise rise-3 mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Cta href="#contact">
              Start a Project
              <ArrowRight className="size-4" aria-hidden />
            </Cta>
            <a
              href="/preview.html"
              className="cta-motion relative inline-flex items-center justify-center gap-2 rounded-full font-medium whitespace-nowrap transition-[transform,box-shadow,background-color,border-color] duration-300 ease-out motion-safe:hover:-translate-y-0.5 motion-safe:active:translate-y-0 gloss bg-primary text-primary-foreground shadow-glow hover:bg-primary-glow h-12 px-6 text-sm sm:text-base"
            >
              Preview your own website
            </a>
            <Cta href="#work" variant="glass">
              Explore Our Work
            </Cta>
          </div>
          <div className="hero-proof rise rise-3 mt-12 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-foreground/10 pt-5">
            <span><i /> MADE FOR YOUR BUSINESS</span>
            <span><i /> WORKS ON MOBILE</span>
            <span><i /> EASY TO CONTACT</span>
          </div>
        </div>

        <div className="hero-visual-wrap rise rise-2 relative mx-auto w-full max-w-[34rem] px-3 sm:px-10 lg:px-0">
          <div className="hero-visual-halo" />
          <div className="hero-visual-frame">
            <div className="hero-visual-topline">
              <span>MK / DIGITAL STUDIO</span>
              <span className="flex items-center gap-2"><i /> ONLINE</span>
            </div>
            <GlassVisual />
            <div className="hero-visual-bottomline">
              <span>DESIGNING WHAT'S NEXT</span>
              <span>BHARUCH · INDIA</span>
            </div>
          </div>
          <div className="hero-float-tag hero-float-tag-top">01 <b>IDEA</b></div>
          <div className="hero-float-tag hero-float-tag-bottom">02 <b>IMPACT</b></div>
        </div>
      </div>
      <div aria-hidden className="hero-bottom-rule mx-auto mt-16 max-w-6xl" />
    </section>
  );
}
