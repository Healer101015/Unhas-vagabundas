import { describe, expect, it } from "vitest";

import { PHONE_DISPLAY, PHONE_TEL, WHATSAPP_NUMBER, contactLink, hasWhatsApp } from "@/lib/business";

// The studio's WhatsApp number drives every booking button, so it must be
// present, correctly formatted, and used by the composed booking message.
describe("Booking contact", () => {
  it("uses the studio WhatsApp number with country code and DDD", () => {
    expect(WHATSAPP_NUMBER).toBe("5581998331808");
    expect(hasWhatsApp()).toBe(true);
  });

  it("opens WhatsApp with the booking message pre-filled", () => {
    const url = new URL(contactLink("Olá, Beatriz! Gostaria de agendar um horário."));

    expect(url.origin + url.pathname).toBe("https://wa.me/5581998331808");
    expect(url.searchParams.get("text")).toBe("Olá, Beatriz! Gostaria de agendar um horário.");
  });

  it("shows the number to visitors as (81) 99833-1808", () => {
    expect(PHONE_DISPLAY).toBe("(81) 99833-1808");
    expect(PHONE_TEL).toBe("tel:+5581998331808");
  });
});
