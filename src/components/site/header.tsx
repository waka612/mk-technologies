import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { brand, navLinks } from "@/lib/site-content";

import { Cta } from "./cta";

export function Header() {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onResize = () => desktop.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onResize);
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="glass flex items-center justify-between gap-4 rounded-2xl py-2.5 pr-2.5 pl-5">
          <a
            href="#home"
            className="font-display text-base font-semibold tracking-[0.12em] whitespace-nowrap text-foreground"
            aria-label={`${brand.name} — home`}
          >
            {brand.mark}
            <span className="text-primary-glow"> {brand.markRest}</span>
          </a>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="rounded-full px-4 py-2 text-sm text-muted-foreground transition-colors duration-300 hover:bg-accent hover:text-foreground"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <Cta href="#contact" size="sm" className="hidden sm:inline-flex">
              Start a Project
            </Cta>
            <button
              ref={toggleRef}
              type="button"
              className="inline-flex size-10 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:bg-accent lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
            </button>
          </div>
        </div>

        <nav
          id="mobile-menu"
          aria-label="Mobile"
          hidden={!open}
          className="glass-solid mt-2 rounded-2xl p-3 lg:hidden"
        >
          <ul className="flex flex-col">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-xl px-4 py-3 text-base text-foreground transition-colors hover:bg-accent"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <Cta href="#contact" className="mt-2 w-full" onClick={() => setOpen(false)}>
            Start a Project
          </Cta>
        </nav>
      </div>
    </header>
  );
}
