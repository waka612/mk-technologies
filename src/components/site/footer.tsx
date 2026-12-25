import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";

import { brand, contact, navLinks } from "@/lib/site-content";

const contactLinks = [
  {
    label: "Email",
    value: contact.email,
    href: contact.emailHref,
    detail: "For project briefs and enquiries",
    Icon: Mail,
  },
  {
    label: "WhatsApp · 1",
    value: contact.phoneDisplay,
    href: contact.whatsappHref,
    detail: "Message our primary WhatsApp",
    Icon: MessageCircle,
    external: true,
  },
  {
    label: "WhatsApp · 2",
    value: contact.secondPhoneDisplay,
    href: contact.secondWhatsappHref,
    detail: "Message our second WhatsApp",
    Icon: MessageCircle,
    external: true,
  },
  {
    label: "Call · 1",
    value: contact.phoneDisplay,
    href: contact.phoneHref,
    detail: "Call our primary number",
    Icon: Phone,
  },
  {
    label: "Call · 2",
    value: contact.secondPhoneDisplay,
    href: contact.secondPhoneHref,
    detail: "Call our second number",
    Icon: Phone,
  },
];

export function Footer() {
  return (
    <footer className="relative isolate overflow-hidden border-t border-border px-4 pt-14 pb-6 sm:px-6 sm:pt-20">
      <div aria-hidden className="footer-glow absolute inset-x-0 bottom-0 -z-10 h-72" />
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-7 border-b border-border pb-9 sm:gap-8 sm:pb-12 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-12">
          <div className="min-w-0">
            <p className="eyebrow">LET'S BUILD SOMETHING</p>
            <p className="mt-4 max-w-3xl font-display text-[clamp(2.2rem,7vw,5.8rem)] leading-[0.98] font-semibold tracking-tight text-balance text-silver">
              {brand.footerLine}
            </p>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              Have a project in mind? Tell us what your business needs and let's take it from there.
            </p>
          </div>
          <a
            href="#contact"
            className="cta-motion gloss inline-flex min-h-12 w-full items-center justify-center gap-2 self-start rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-glow transition duration-300 hover:-translate-y-1 hover:bg-primary-glow sm:w-fit lg:self-end"
          >
            Start a Project <ArrowUpRight className="size-4" aria-hidden />
          </a>
        </div>

        <div className="grid gap-9 py-9 sm:gap-10 sm:py-11 lg:grid-cols-12 lg:gap-10">
          <div className="min-w-0 lg:col-span-4">
            <a href="#home" className="inline-flex font-display text-lg font-bold tracking-[0.12em] text-foreground">
              MK <span className="ml-1 text-primary-glow">TECHNOLOGIES</span>
            </a>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
              Modern websites and digital experiences for businesses ready to move forward.
            </p>
            <p className="mt-5 flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="size-4 shrink-0 text-primary-glow" aria-hidden />
              Bharuch, Gujarat, India
            </p>
          </div>

          <nav aria-label="Footer navigation" className="min-w-0 lg:col-span-2">
            <h2 className="font-mono text-xs tracking-[0.22em] text-muted-foreground uppercase">Explore</h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-5 gap-y-3 text-sm text-muted-foreground sm:grid-cols-3 lg:grid-cols-1">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="footer-link transition-colors hover:text-primary-glow">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="min-w-0 lg:col-span-6">
            <div className="flex flex-wrap items-end justify-between gap-2">
              <h2 className="font-mono text-xs tracking-[0.22em] text-muted-foreground uppercase">Get in touch</h2>
              <span className="text-xs text-muted-foreground">Choose how you'd like to reach us</span>
            </div>
            <ul className="mt-4 grid grid-cols-1 gap-3 min-[420px]:grid-cols-2">
              {contactLinks.map(({ label, value, href, detail, Icon, external }) => (
                <li key={label} className="min-w-0">
                  <a
                    href={href}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="footer-contact-card group flex h-full min-w-0 items-center gap-3 rounded-2xl glass-inset p-3.5 transition duration-500 ease-out motion-safe:hover:-translate-y-1 hover:border-primary-glow/50 hover:bg-primary/10 sm:p-4"
                  >
                    <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary-glow transition group-hover:shadow-glow">
                      <Icon className="size-5" aria-hidden />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[11px] tracking-wide text-muted-foreground">{label}</span>
                      <span className="mt-1 block break-all text-sm font-semibold text-foreground">{value}</span>
                      <span className="mt-1 block text-xs leading-relaxed text-muted-foreground">{detail}</span>
                    </span>
                    <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary-glow" aria-hidden />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-border pt-5 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {brand.name}. All rights reserved.</p>
          <a href="#home" className="footer-link w-fit transition-colors hover:text-primary-glow">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
