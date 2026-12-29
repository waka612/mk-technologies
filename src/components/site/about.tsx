import { about } from "@/lib/site-content";

import { Section } from "./section";

export function About() {
  return (
    <Section
      id="about"
      eyebrow="About"
      title={about.headline.map((line, index) => (
        <span key={line} className={index === 1 ? "block text-primary-glow" : "block"}>
          {line}
        </span>
      ))}
      description={about.body}
    >
      <ul className="grid gap-4 md:grid-cols-2">
        {about.founders.map((founder, index) => (
          <li key={founder.name} className="reveal glass glass-interactive relative overflow-clip rounded-3xl p-6 sm:p-10">
            <span
              aria-hidden
              className="parallax-view parallax-mid absolute -right-2 -bottom-8 font-display text-[9rem] leading-none font-semibold text-foreground/5 select-none sm:text-[12rem]"
            >
              {founder.name.charAt(0)}
            </span>
            <p className="relative font-mono text-xs tracking-[0.3em] text-primary-glow uppercase">
              {founder.role} · 0{index + 1}
            </p>
            <h3 className="relative mt-16 font-display text-3xl leading-tight font-semibold tracking-tight text-chrome sm:mt-24 sm:text-5xl">
              {founder.name.split(" ").map((part) => (
                <span key={part} className="block">
                  {part}
                </span>
              ))}
            </h3>
          </li>
        ))}
      </ul>
    </Section>
  );
}
