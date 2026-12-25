/**
 * All homepage copy lives here so it can be edited without touching layout.
 * Keep everything truthful: no invented metrics, testimonials or contact details.
 */

export const brand = {
  name: "MK TECH",
  eyebrow: "DESIGN. DEVELOP. DELIVER.",
  headline: "We Build Digital Experiences That Move Businesses Forward.",
  intro:
    "We create modern, professional websites that help businesses establish a powerful online presence.",
  footerLine: "BUILDING THE DIGITAL FUTURE",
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
    description:
      "A clear, professional home for your business online — who you are, what you offer and how to reach you.",
  },
  {
    title: "Hotel & Restaurant Websites",
    description:
      "Websites for hospitality that present your rooms, menu, location and atmosphere to guests before they arrive.",
  },
  {
    title: "Portfolio Websites",
    description:
      "A focused showcase for your work, built to let the projects speak and to make getting in touch simple.",
  },
  {
    title: "Landing Pages",
    description:
      "Single, purposeful pages built around one offer, one message and one clear next step.",
  },
  {
    title: "Website Redesign",
    description:
      "A modern rebuild of an existing site — cleaner structure, sharper visuals and a layout that works on every screen.",
  },
] as const;

export const selectedWork = {
  name: "Hotel Classic",
  url: "https://hotelclassic.co.in/",
  displayUrl: "hotelclassic.co.in",
  summary:
    "A paid hotel website project, built jointly by Mohammed Waka and Kutub Godar. Kutub handled most of the development. The goal was to establish the hotel's online presence.",
  facts: [
    { label: "Project", value: "Hotel website" },
    { label: "Engagement", value: "Paid client project" },
    { label: "Built by", value: "Mohammed Waka & Kutub Godar" },
    { label: "Development", value: "Mostly handled by Kutub Godar" },
    { label: "Goal", value: "Establish the hotel's online presence" },
  ],
} as const;

export const about = {
  headline: ["Two Minds.", "One Vision.", "Limitless Possibilities."],
  body: "MK TECH was founded by Mohammed Waka and Kutub Godar. We design and build websites together, from the first idea to the finished site.",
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
  secondPhoneHref: "tel:+919998919003",
  whatsappHref: "https://wa.me/917041581169",
  secondWhatsappHref: "https://wa.me/919998919003",
} as const;

export const contactDetails = [
  { label: "Email", value: contact.email, href: contact.emailHref, external: false },
  { label: "WhatsApp · 1", value: contact.phoneDisplay, href: contact.whatsappHref, external: true },
  { label: "WhatsApp · 2", value: contact.secondPhoneDisplay, href: contact.secondWhatsappHref, external: true },
  { label: "Call · 1", value: contact.phoneDisplay, href: contact.phoneHref, external: false },
  { label: "Call · 2", value: contact.secondPhoneDisplay, href: contact.secondPhoneHref, external: false },
] as const;

export const projectTypes = [...services.map((s) => s.title), "Something else"];
