export type EventId = "baraat" | "walima";
export interface WeddingEvent {
  id: EventId;
  title: string;
  date: string;
  day: string;
  time: string;
  venue: string;
  address: string;
  mapUrl?: string;
}
export const initialEvents: WeddingEvent[] = [
  { id: "baraat", title: "Baraat", date: "2027-01-01", day: "", time: "18:00", venue: "Viva la Vida - Marriage Hall Garrison Hall No 5", address: "", mapUrl: "https://maps.app.goo.gl/tdE61hz5Mv7Z4pbv5" },
  { id: "walima", title: "Walima", date: "2027-01-02", day: "", time: "19:00", venue: "Al Jannat Royale", address: "", mapUrl: "https://maps.app.goo.gl/qcT6NuxVoUfC9PTu8" },
];
export function eventTimestamp(event: WeddingEvent): number | null {
  if (!event.date || !event.time) return null;
  const value = Date.parse(`${event.date}T${event.time}:00+05:00`);
  return Number.isFinite(value) ? value : null;
}
export function nextEvent(events: WeddingEvent[], now: number): WeddingEvent | null {
  return events.filter(event => { const at = eventTimestamp(event); return at !== null && at > now; })
    .sort((a, b) => (eventTimestamp(a) ?? 0) - (eventTimestamp(b) ?? 0))[0] ?? null;
}
export function countdownParts(target: number, now: number) {
  const seconds = Math.max(0, Math.floor((target - now) / 1000));
  return { days: Math.floor(seconds / 86400), hours: Math.floor(seconds / 3600) % 24, minutes: Math.floor(seconds / 60) % 60, seconds: seconds % 60 };
}
export function directionsUrl(event: WeddingEvent): string | null {
  if (event.mapUrl) return event.mapUrl;
  if (!event.address.trim()) return null;
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent([event.venue.trim(), event.address.trim()].filter(Boolean).join(", "))}`;
}
export function displayDate(date: string): string {
  if (!date) return "[Date to be confirmed]";
  return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Karachi" }).format(new Date(`${date}T12:00:00+05:00`));
}
export function dayFromDate(date: string): string {
  if (!date) return "";
  return new Intl.DateTimeFormat("en-GB", { weekday: "long", timeZone: "Asia/Karachi" }).format(new Date(`${date}T12:00:00+05:00`));
}
export function displayTime(time: string): string {
  if (!time) return "[Starting time to be confirmed]";
  const [hour, minute] = time.split(":");
  const h = Number(hour);
  return `${h % 12 || 12}:${minute ?? "00"} ${h >= 12 ? "PM" : "AM"} PKT`;
}
export function eventShareUrl(event: WeddingEvent, invitationUrl: string): string {
  const text = [
    `You are cordially invited to ${event.title}`, "Muhammad Hassan & Anaya Khalid",
    displayDate(event.date), event.day || dayFromDate(event.date) || "[Day to be confirmed]",
    displayTime(event.time), event.venue || "[Venue name to be confirmed]",
    event.address || "[Complete venue address to be confirmed]",
    directionsUrl(event), `${invitationUrl.split("#")[0]}#${event.id}`,
  ].filter(Boolean).join("\n");
  return `https://wa.me/?text=${encodeURIComponent(text)}`;
}
