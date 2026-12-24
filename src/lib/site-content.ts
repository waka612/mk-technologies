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

/**
 * PLACEHOLDERS — replace `value` with the real details and set `isPlaceholder`
 * to false once the business email and WhatsApp number are available.
 */
export const contactDetails = [
  { label: "Email", value: "Business email to be added", isPlaceholder: true },
  { label: "WhatsApp", value: "WhatsApp number to be added", isPlaceholder: true },
] as const;

export const projectTypes = [...services.map((s) => s.title), "Something else"];
