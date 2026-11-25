import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowRight, Heart, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { WeddingOrnament } from "@/components/wedding-ornament";
import { WeddingEnvelope } from "@/components/wedding-envelope";
import { WeddingEvents } from "@/components/wedding-events";
import { initialEvents } from "@/lib/wedding-events";
import stationery from "@/assets/wedding-stationery.png.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Hassan & Anaya — A Celebration of Two Families" },
      { name: "description", content: "You are warmly invited to celebrate the wedding of Muhammad Hassan and Anaya Khalid. Open a personalised Pakistani wedding invitation." },
      { property: "og:title", content: "Hassan & Anaya — You're Invited" },
      { property: "og:description", content: "With love and joy, a celebration of two families. The wedding invitation of Muhammad Hassan and Anaya Khalid." },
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
      <img className="stationery-art" src={stationery.url} alt="" />
      <div className="opening-inner">
        <div className="arabic" lang="ar" dir="rtl">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</div>
        <p className="eyebrow text-muted-foreground">A celebration of two families</p>
        <h1>Hassan <span>&</span> Anaya</h1>
        <p className="opening-subtitle">You are cordially invited</p>
        <WeddingOrnament />
        <WeddingEnvelope opening={opening} onOpen={openInvitation} />
        <p className="awaiting-message" aria-live="polite">{opening ? "A beautiful beginning…" : "A special invitation awaits you"}</p>
        <Button variant="invitation" onClick={openInvitation} disabled={opening}>
          {opening ? "With love…" : "Open your invitation"}<ArrowRight />
        </Button>
        <div className="opening-footer"><Heart strokeWidth={1.2} />An invitation to a beautiful beginning</div>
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
            <p className="invitation-intro">Together with our families,<br />we joyfully invite you to celebrate<br />the wedding of</p>
            <h1 className="couple-name">Muhammad Hassan</h1>
            <div className="couple-ampersand">&</div>
            <h2 className="couple-name">Anaya Khalid</h2>
            <p className="celebration-caption">A celebration of two families</p>
            <WeddingOrnament />
            <p className="date-placeholder">[Wedding date to be confirmed]</p>
            <Button variant="stationery" size="icon" className="scroll-cue" aria-label="View the wedding celebrations" onClick={() => goTo("celebrations")}><ArrowDown strokeWidth={1} /></Button>
          </div>
        </section>
        <WeddingEvents events={events} onChange={updated => setEvents(current => current.map(event => event.id === updated.id ? updated : event))} />
        <section id="rsvp" className="rsvp-foundation">
          <WeddingOrnament />
          <h2>We’d love to have you with us</h2>
          <p>Your presence would make our celebration complete.</p>
          <p className="placeholder">[RSVP details to be added]</p>
        </section>
      </main>
      <footer className="wedding-footer">
        <Heart className="mx-auto size-4 text-gold" strokeWidth={1} />
        <h2>With love & gratitude</h2>
        <p>Hassan & Anaya</p>
        <p className="eyebrow">A celebration of two families</p>
        <Button variant="stationery" onClick={replayInvitation}><RotateCcw />Replay invitation animation</Button>
      </footer>
    </div>
  );
}

