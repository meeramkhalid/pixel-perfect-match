import { useEffect, useState } from "react";
import { ArrowDown, ArrowUp, CalendarDays, Clock3, MapPin, Pencil, Save, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { WeddingOrnament } from "@/components/wedding-ornament";
import { countdownParts, dayFromDate, directionsUrl, displayDate, displayTime, eventTimestamp, nextEvent, type WeddingEvent, type EventId } from "@/lib/wedding-events";
import baraatArt from "@/assets/baraat-lantern-panel.webp.asset.json";
import walimaArch from "@/assets/walima-sculpted-top.webp.asset.json";
import walimaCorner from "@/assets/walima-sculpted-corner.webp.asset.json";
import walimaBed from "@/assets/walima-sculpted-bed.webp.asset.json";

function WalimaDecoration() {
  return (
    <div className="walima-decoration" aria-hidden="true">
      <div className="walima-arch-glow" />
      <svg className="walima-arch-outline" viewBox="0 0 500 900" preserveAspectRatio="none">
        <path d="M18 876V234C18 118 122 24 250 24S482 118 482 234V876Z" />
        <path d="M30 876V236C30 126 129 36 250 36S470 126 470 236V876" />
      </svg>
      <img className="walima-floral-arch" src={walimaArch.url} alt="" />
      <img className="walima-floral-bed" src={walimaBed.url} alt="" />
      <img className="walima-corner walima-corner-left" src={walimaCorner.url} alt="" />
      <img className="walima-corner walima-corner-right" src={walimaCorner.url} alt="" />
      <div className="walima-sparkles">{Array.from({ length: 14 }, (_, index) => <i key={index} />)}</div>
    </div>
  );
}

export function WeddingEvents({ events, onChange }: { events: WeddingEvent[]; onChange: (event: WeddingEvent) => void }) {
  const [editing, setEditing] = useState<WeddingEvent | null>(null);
  const [canEdit, setCanEdit] = useState(false);
  useEffect(() => { const h = window.location.hostname; setCanEdit(window.self !== window.top || h.startsWith("id-preview--") || h === "localhost" || new URLSearchParams(window.location.search).has("edit")); }, []);
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => { setNow(Date.now()); const timer = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(timer); }, []);
  const upcoming = now === null ? null : nextEvent(events, now);
  const target = upcoming ? eventTimestamp(upcoming) : null;
  const parts = target !== null && now !== null ? countdownParts(target, now) : null;
  const allScheduled = events.every(event => eventTimestamp(event) !== null);
  function moveTo(id: EventId) {
    document.getElementById(id)?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  }
  return (
    <>
      <section id="celebrations" className="event-heading">
        <p className="eyebrow text-gold">Two occasions. One beautiful beginning.</p>
        <h2>The Celebrations</h2><WeddingOrnament />
        <div className="wedding-timeline" aria-label="Wedding event timeline">
          {events.map((event, i) => <div key={event.id} className={`timeline-stop timeline-${event.id}`}>
            <Button variant="stationery" className="timeline-button" onClick={() => moveTo(event.id)}><span className="timeline-number">0{i + 1}</span><span>{event.title}</span></Button>
            <p>{displayDate(event.date)}</p><small>{event.day || dayFromDate(event.date) || "[Day to be confirmed]"}</small>
          </div>)}
        </div>
      </section>
      <div className="event-band">
        {events.map((event, i) => {
          const maps = directionsUrl(event);
          return <section id={event.id} key={event.id} className={`event-section event-${event.id}`} aria-labelledby={`${event.id}-title`}>
            {event.id === "baraat" ? <>
              <img className="event-panel-art" src={baraatArt.url} alt="" loading="lazy" />
              <img className="event-panel-art event-panel-art-lamps" src={baraatArt.url} alt="" loading="lazy" />
            </> : <WalimaDecoration />}
            {canEdit && <Button variant="event" size="icon" className="event-edit" aria-label={`Edit ${event.title} details`} title={`Edit ${event.title} details`} onClick={() => setEditing({ ...event })}><Pencil /></Button>}
            <div className="event-panel-content">
              {event.id === "baraat" && <p className="event-bismillah arabic" lang="ar" dir="rtl">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</p>}
              <p className="eyebrow event-kicker">{event.id === "baraat" ? "An evening of love & togetherness" : "A gathering of joy & blessings"}</p>
              <p className="urdu" lang="ur" dir="rtl">{event.id === "baraat" ? "بارات" : "ولیمہ"}</p>
              <h3 id={`${event.id}-title`}>{event.title}</h3>
              <p className="event-couple">{event.id === "walima" ? <>Muhammad Hassan<br /><span>&</span><br />Anaya Khalid</> : <>Muhammad Hassan <span>&</span> Anaya Khalid</>}</p>
              <WeddingOrnament />
              <div className="event-date-block"><CalendarDays /><p>{displayDate(event.date)}</p><span>{event.day || dayFromDate(event.date) || "[Day to be confirmed]"}</span></div>
              <div className="event-time-block"><Clock3 /><p>{event.time ? `Arrival ${displayTime(event.time)}` : displayTime(event.time)}</p></div>
              <div className="event-venue-block"><MapPin /><h4>{event.venue || "[Venue name to be confirmed]"}</h4></div>
              <div className="event-actions">
                {maps ? <Button variant="event" asChild><a href={maps} target="_blank" rel="noopener noreferrer">Get Directions</a></Button> : null}
              </div>
              {event.id !== "baraat" && <Button variant="event" className="event-next" onClick={() => moveTo(event.id === "baraat" ? "walima" : "baraat")}>{i === 0 ? <>Walima<ArrowDown /></> : <>Baraat<ArrowUp /></>}</Button>}
            </div>
          </section>;
        })}
      </div>
      <section className="next-event-countdown" aria-label="Countdown to the next upcoming event">
        <Sparkles className="countdown-symbol" strokeWidth={1} />
        <p className="eyebrow text-gold">Every moment brings us closer</p>
        <h2>{upcoming ? `Until ${upcoming.title}` : "Until we celebrate"}</h2>
        <div className="countdown-units">{(["days", "hours", "minutes", "seconds"] as const).map(unit => <div key={unit}><span>{parts ? String(parts[unit]).padStart(2, "0") : "—"}</span><small>{unit}</small></div>)}</div>
        <p className="countdown-note">{upcoming ? `${displayDate(upcoming.date)} · Arrival ${displayTime(upcoming.time)}` : allScheduled && now !== null ? "With love, thank you for celebrating with us." : events.some(event => event.date) ? events.filter(event => event.date).map(event => `${event.title}: ${displayDate(event.date)}`).join(" · ") : "[Event dates and starting times to be confirmed]"}</p>
        <WeddingOrnament />
      </section>
      <Dialog open={editing !== null} onOpenChange={open => { if (!open) setEditing(null); }}>
        <DialogContent className="event-editor">
          <DialogHeader><DialogTitle>Edit {editing?.title} details</DialogTitle><DialogDescription>Changes apply to this preview only and reset when the page is refreshed. Times are in Pakistan Standard Time.</DialogDescription></DialogHeader>
          {editing && <form onSubmit={e => { e.preventDefault(); onChange(editing); setEditing(null); }} className="event-edit-form">
            <label>Event title<Input value={editing.title} required onChange={e => setEditing({ ...editing, title: e.target.value })} /></label>
            <div className="event-edit-row"><label>Date<Input type="date" value={editing.date} onChange={e => setEditing({ ...editing, date: e.target.value, day: dayFromDate(e.target.value) })} /></label><label>Day<Input placeholder="[Day to be confirmed]" value={editing.day} onChange={e => setEditing({ ...editing, day: e.target.value })} /></label></div>
            <label>Arrival time<Input type="time" value={editing.time} onChange={e => setEditing({ ...editing, time: e.target.value })} /></label>
            <label>Venue name<Input placeholder="[Venue name to be confirmed]" value={editing.venue} onChange={e => setEditing({ ...editing, venue: e.target.value })} /></label>
            <label>Complete venue address<Input placeholder="[Complete venue address to be confirmed]" value={editing.address} onChange={e => setEditing({ ...editing, address: e.target.value })} /></label>
            <Button variant="invitation" type="submit"><Save />Apply details</Button>
          </form>}
        </DialogContent>
      </Dialog>
    </>
  );
}
