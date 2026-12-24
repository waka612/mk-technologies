import { brand, contactDetails, navLinks } from "@/lib/site-content";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-border px-4 pt-16 pb-10 sm:px-6">
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-64 bg-primary/10 blur-3xl" />
      <div className="mx-auto max-w-6xl">
        <p className="font-display text-[clamp(2rem,8.5vw,6.5rem)] leading-[0.95] font-semibold tracking-tight text-balance text-silver">
          {brand.footerLine}
        </p>
        <div className="mt-14 flex flex-col gap-8 border-t border-border pt-8 md:flex-row md:items-start md:justify-between">
          <a href="#home" className="font-display text-sm font-semibold tracking-[0.12em] whitespace-nowrap text-foreground">
            {brand.mark}
            <span className="text-primary-glow"> {brand.markRest}</span>
          </a>
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-muted-foreground">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="transition-colors hover:text-foreground">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <ul aria-label="Contact" className="flex flex-col gap-2 text-sm text-muted-foreground">
            {contactDetails.map((detail) => (
              <li key={detail.label}>
                {detail.href ? (
                  <a
                    href={detail.href}
                    {...(detail.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="transition-colors hover:text-foreground"
                  >
                    {detail.label === "Email" ? detail.value : `${detail.label} ${detail.value}`}
                  </a>
                ) : (
                  detail.value
                )}
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-8 text-sm text-muted-foreground">© 2026 {brand.name}</p>
      </div>
    </footer>
  );
}
