import { describe, expect, it } from "vitest";

import { contact, contactDetails } from "@/lib/site-content";

describe("Contact details", () => {
  it("offers the second number on WhatsApp only, never as a call link", () => {
    const links = contactDetails.map((detail) => detail.href);
    expect(links).toContain("https://wa.me/919998919003");
    expect(JSON.stringify([contact, contactDetails])).not.toContain("tel:+919998919003");
  });

  it("keeps the call link for the primary number", () => {
    expect(contactDetails.map((detail) => detail.href)).toContain("tel:+917041581169");
  });
});
