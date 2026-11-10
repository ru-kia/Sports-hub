import { describe, expect, it } from "vitest";
import { EVENTS, getSportingEventStatus } from "./content";

describe("date-aware sports event status", () => {
  it("moves the CAF AFCON qualifier window from upcoming to in progress to completed", () => {
    const qualifiers = EVENTS.find((event) => event.id === "afcon-qualifiers-2027");
    expect(qualifiers).toBeDefined();
    if (!qualifiers) throw new Error("AFCON qualifier entry is missing");

    expect(getSportingEventStatus(qualifiers, new Date("2026-11-08T12:00:00.000Z"))).toBe("upcoming");
    expect(getSportingEventStatus(qualifiers, new Date("2026-11-10T12:00:00.000Z"))).toBe("in-progress");
    expect(getSportingEventStatus(qualifiers, new Date("2026-11-18T12:00:00.000Z"))).toBe("completed");
  });
});
