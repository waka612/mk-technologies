/**
 * All homepage copy lives here so it can be edited without touching layout.
 * Keep everything truthful: no invented metrics, testimonials or contact details.
 */

export const brand = {
  name: "MK TECH",
  eyebrow: "WEBSITES FOR LOCAL BUSINESSES",
  headline: "Take Your Business Online with MK Tech.",
  intro:
    "We build clean, modern websites that help people find your business and contact you.",
  footerLine: "LET'S GROW YOUR BUSINESS ONLINE",
} as const;

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Our Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
] as const;

export const services = [
  {
    title: "Business Websites",
    description: "Show your services, business details and contact information in one place.",
  },
  {
    title: "Hotel & Restaurant Websites",
    description: "Show your rooms, menu, photos and location to your next guests.",
  },
  {
    title: "Portfolio Websites",
    description: "Put your work online and make it easy for people to contact you.",
  },
  {
    title: "Landing Pages",
    description: "A simple page that puts one service, offer or idea in the spotlight.",
  },
  {
    title: "Website Redesign",
    description: "Give your old website a fresh, modern look that works on phones too.",
  },
] as const;

export const selectedWork = {
  name: "Hotel Classic",
  url: "https://hotelclassic.co.in/",
  displayUrl: "hotelclassic.co.in",
  summary:
    "We built a website for Hotel Classic to help guests find the hotel and learn more online.",
  facts: [
    { label: "Website", value: "Hotel website" },
    { label: "Project", value: "Paid client project" },
    { label: "Built by", value: "Mohammed Waka & Kutub Godar" },
  ],
} as const;

export const about = {
  headline: ["Two People.", "One Goal."],
  body: "We're Mohammed Waka and Kutub Godar. We build websites that help businesses get noticed online.",
  founders: [
    { name: "Mohammed Waka", role: "Co-founder" },
    { name: "Kutub Godar", role: "Co-founder" },
  ],
} as const;

/** Real contact details supplied by MK TECH. Edit here to change them everywhere. */
export const contact = {
  email: "mktech162@gmail.com",
  emailHref: "mailto:mktech162@gmail.com",
  phoneDisplay: "+91 70415 81169",
  phoneHref: "tel:+917041581169",
  secondPhoneDisplay: "+91 99989 19003",
  whatsappHref: "https://wa.me/917041581169",
  secondWhatsappHref: "https://wa.me/919998919003",
} as const;

export const contactDetails = [
  { label: "Email", value: contact.email, href: contact.emailHref, external: false },
  { label: "WhatsApp · 1", value: contact.phoneDisplay, href: contact.whatsappHref, external: true },
  { label: "WhatsApp · 2", value: contact.secondPhoneDisplay, href: contact.secondWhatsappHref, external: true },
  { label: "Call · 1", value: contact.phoneDisplay, href: contact.phoneHref, external: false },
] as const;

export const projectTypes = [...services.map((s) => s.title), "Something else"];
