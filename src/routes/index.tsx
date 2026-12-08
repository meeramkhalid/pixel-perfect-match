import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowRight, Heart, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { WeddingOrnament } from "@/components/wedding-ornament";
import { WeddingEnvelope } from "@/components/wedding-envelope";
import { WeddingEvents } from "@/components/wedding-events";
import { initialEvents, displayDate, dayFromDate } from "@/lib/wedding-events";
import stationery from "@/assets/wedding-stationery.png.asset.json";
import embossedStationery from "@/assets/embossed-stationery.webp.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Hassan & Anaya — A Celebration of Two Families" },
      { name: "description", content: "You are warmly invited to celebrate the wedding of Muhammad Hassan and Anaya Khalid. Open a personalised Pakistani wedding invitation." },
      { property: "og:title", content: "Hassan & Anaya — You're Invited" },
      { property: "og:description", content: "With love and joy, the family of Muhammad Hassan invites you to celebrate his wedding with Anaya Khalid." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [opened, setOpened] = useState(false);
  const [opening, setOpening] = useState(false);
  const [active, setActive] = useState("invitation");
  const [events, setEvents] = useState(initialEvents);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const invitationRef = useRef<HTMLDivElement>(null);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
  useEffect(() => {
    if (opened) {
      invitationRef.current?.focus({ preventScroll: true });
      const id = window.location.hash.slice(1);
      if (id === "baraat" || id === "walima") {
        setActive(id);
        document.getElementById(id)?.scrollIntoView();
      }
    }
  }, [opened]);
  function openInvitation() {
    if (opening) return;
    setOpening(true);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    timer.current = setTimeout(() => { setOpened(true); setOpening(false); window.scrollTo(0, 0); }, reduced ? 0 : 3400);
  }
  function replayInvitation() {
    setOpened(false);
    setOpening(false);
    setActive("invitation");
    window.scrollTo(0, 0);
  }
  function goTo(id: string) {
    setActive(id);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  }
  if (!opened) return (
    <main className={`opening ${opening ? "is-opening" : ""}`}>
      <img className="opening-backdrop" src={embossedStationery.url} alt="" />
      <div className="opening-inner">
        <WeddingEnvelope opening={opening} onOpen={openInvitation} />
        <Button variant="invitation" onClick={openInvitation} disabled={opening}>
          Open your invitation<ArrowRight />
        </Button>
      </div>
    </main>
  );
  return (
    <div className="invitation-page" ref={invitationRef} tabIndex={-1}>
      <header className="wedding-nav">
        <span className="nav-monogram">H&A</span>
        <nav className="nav-links" aria-label="Wedding invitation">
          {[["invitation", "Invitation"], ["baraat", "Baraat"], ["walima", "Walima"], ["rsvp", "RSVP"]].map(([id, label]) => id && <Button key={id} variant="stationery" aria-current={active === id ? "true" : undefined} onClick={() => goTo(id)}>{label}</Button>)}
        </nav>
        <Button variant="stationery" size="icon" aria-label="Replay invitation animation" title="Replay invitation animation" onClick={replayInvitation}><RotateCcw /></Button>
      </header>
      <main>
        <section id="invitation" className="invitation-hero">
          <img className="stationery-art" src={stationery.url} alt="" />
          <div className="invitation-content">
            <div className="arch-frame" />
            <div className="arabic" lang="ar" dir="rtl">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</div>
            <p className="blessing-translation">In the name of Allah, the Most Gracious, the Most Merciful</p>
            <WeddingOrnament />
            <p className="urdu" lang="ur" dir="rtl">دعوتِ شادی</p>
            <p className="invitation-intro">With the blessings of Allah,<br />Mr. & Mrs. Khalid<br />joyfully invite you to celebrate<br />the wedding of their beloved son</p>
            <h1 className="couple-name">Muhammad Hassan</h1>
            <div className="couple-ampersand">&</div>
            <h2 className="couple-name">Anaya Khalid</h2>
            <p className="celebration-caption">A celebration of two families</p>
            <WeddingOrnament />
            <div className="hero-dates">{events.map(event => <p key={event.id}><span>{event.title}</span>{[event.day || dayFromDate(event.date), displayDate(event.date)].filter(Boolean).join(", ")}</p>)}</div>
            <Button variant="stationery" size="icon" className="scroll-cue" aria-label="View the wedding celebrations" onClick={() => goTo("celebrations")}><ArrowDown strokeWidth={1} /></Button>
          </div>
        </section>
        <WeddingEvents events={events} onChange={updated => setEvents(current => current.map(event => event.id === updated.id ? updated : event))} />
        <section id="rsvp" className="rsvp-foundation">
          <WeddingOrnament />
          <h2>Join us in celebrating our son’s special day</h2>
          <p>Your presence and duas would mean the world to our family.</p>
          <p className="placeholder">[RSVP details to be added]</p>
        </section>
      </main>
      <footer className="wedding-footer">
        <Heart className="mx-auto size-4 text-gold" strokeWidth={1} />
        <h2>With love & duas</h2>
        <p>Mr. & Mrs. Khalid & family</p>
        <p className="eyebrow">A celebration of two families</p>
        <Button variant="stationery" onClick={replayInvitation}><RotateCcw />Replay invitation animation</Button>
      </footer>
    </div>
  );
}

