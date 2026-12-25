/** Decorative, code-drawn liquid-glass composition. No images, so it loads instantly. */
export function GlassVisual() {
  return (
    <div aria-hidden className="hero-diagram-float relative mx-auto aspect-square w-full max-w-md lg:max-w-none">
      <div className="absolute inset-[8%] rounded-full bg-primary/35 blur-3xl" />
      <div className="absolute top-[4%] right-[2%] size-[38%] rounded-full bg-primary-glow/25 blur-2xl float-slow" />

      {/* Liquid core */}
      <div className="liquid-blob absolute inset-[14%]" />
      <div className="liquid-blob liquid-blob-alt absolute inset-[26%] opacity-80" />

      {/* Rings */}
      <div className="absolute inset-[4%] rounded-full border border-foreground/10" />
      <div className="absolute inset-[-4%] rounded-full border border-foreground/5" />

      {/* Glass panes */}
      <div className="glass float-slow absolute top-[10%] left-0 w-[52%] -rotate-6 rounded-3xl p-5">
        <div className="flex items-center gap-2">
          <span className="size-2 rounded-full bg-primary-glow" />
          <span className="h-px flex-1 bg-foreground/15" />
        </div>
        <div className="mt-6 space-y-2.5">
          <div className="h-2 w-4/5 rounded-full bg-foreground/25" />
          <div className="h-2 w-3/5 rounded-full bg-foreground/15" />
          <div className="h-2 w-2/5 rounded-full bg-foreground/10" />
        </div>
      </div>

      <div className="glass float-slower absolute right-0 bottom-[8%] w-[58%] rotate-3 rounded-3xl p-5">
        <ul className="space-y-3 font-mono text-[0.65rem] tracking-[0.3em] text-silver sm:text-xs">
          {["DESIGN", "DEVELOP", "DELIVER"].map((word, index) => (
            <li key={word} className="flex items-center justify-between gap-3">
              <span>{word}</span>
              <span className="text-primary-glow">0{index + 1}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="glass float-slow absolute bottom-[30%] left-[8%] size-[22%] rounded-full" />
    </div>
  );
}
