import { describe, expect, it } from "vitest";

import { HOURS } from "@/lib/business";

// Opening hours are shown to visitors exactly as the studio states them,
// including the midday break on Tuesday and Friday.
describe("Studio opening hours", () => {
  const byDay = (day: string) => HOURS.find((h) => h.day === day);

  it("closes the studio on Monday and Sunday", () => {
    expect(byDay("Segunda-feira")?.hours).toBeNull();
    expect(byDay("Domingo")?.hours).toBeNull();
  });

  it("opens Tuesday and Friday 9h to 19h with a 12h to 13h break", () => {
    expect(byDay("Terça-feira")?.hours).toBe("9h – 19h");
    expect(byDay("Terça-feira")?.note).toBe("Pausa 12h – 13h");
    expect(byDay("Sexta-feira")?.hours).toBe("9h – 19h");
    expect(byDay("Sexta-feira")?.note).toBe("Pausa 12h – 13h");
  });

  it("opens Wednesday, Thursday and Saturday 8h to 14h with no break", () => {
    for (const day of ["Quarta-feira", "Quinta-feira", "Sábado"]) {
      expect(byDay(day)?.hours).toBe("8h – 14h");
      expect(byDay(day)?.note).toBeUndefined();
    }
  });

  it("lists every day of the week once", () => {
    expect(HOURS).toHaveLength(7);
    expect(new Set(HOURS.map((h) => h.day)).size).toBe(7);
  });
});
