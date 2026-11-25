import { describe, expect, it } from "vitest";
import { countdownParts, directionsUrl, eventShareUrl, eventTimestamp, initialEvents, nextEvent, type WeddingEvent } from "./wedding-events";

const event: WeddingEvent = { id: "baraat", title: "Baraat", date: "2030-12-01", day: "", time: "19:00", venue: "Test Hall", address: "123 Test Road, Lahore" };
describe("wedding event rules", () => {
  it("contains exactly the two confirmed functions with no invented details", () => {
    expect(initialEvents.map(e => e.id)).toEqual(["baraat", "walima"]);
    expect(initialEvents.every(e => [e.date, e.day, e.time, e.venue, e.address].every(v => v === ""))).toBe(true);
  });
  it("uses Pakistan starting time for the countdown", () => {
    expect(eventTimestamp(event)).toBe(Date.parse("2030-12-01T14:00:00Z"));
  });
  it("selects only the next upcoming scheduled event", () => {
    const walima: WeddingEvent = { ...event, id: "walima", title: "Walima", date: "2030-12-02" };
    expect(nextEvent([walima, event], Date.parse("2030-12-01T13:00:00Z"))?.id).toBe("baraat");
    expect(nextEvent([walima, event], Date.parse("2030-12-01T15:00:00Z"))?.id).toBe("walima");
    expect(nextEvent(initialEvents, 0)).toBeNull();
    expect(nextEvent([event], Date.parse("2030-12-03T00:00:00Z"))).toBeNull();
  });
  it("calculates concrete countdown units without negative values", () => {
    expect(countdownParts(90061000, 0)).toEqual({ days: 1, hours: 1, minutes: 1, seconds: 1 });
    expect(countdownParts(0, 1000)).toEqual({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  });
  it("directions target only the supplied complete address", () => {
    expect(directionsUrl({ ...event, address: "" })).toBeNull();
    expect(new URL(directionsUrl(event) ?? "").searchParams.get("destination")).toBe("Test Hall, 123 Test Road, Lahore");
  });
  it("shares each event separately with groom first and its own destination", () => {
    const text = new URL(eventShareUrl(event, "https://example.com/")).searchParams.get("text") ?? "";
    expect(text).toContain("Muhammad Hassan & Anaya Khalid");
    expect(text).toContain("https://example.com/#baraat");
    expect(text).toContain("123 Test Road, Lahore");
    expect(text).not.toContain("Walima");
  });
});