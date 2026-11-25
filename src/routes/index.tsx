import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowRight, CalendarDays, Clock3, Heart, MapPin, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { WeddingOrnament } from "@/components/wedding-ornament";
import stationery from "@/assets/wedding-stationery.png.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Anaya & Hassan — A Celebration of Two Families" },
      { name: "description", content: "You are warmly invited to celebrate the wedding of Anaya Khalid and Muhammad Hassan. Open a personalised Pakistani wedding invitation." },
      { property: "og:title", content: "Anaya & Hassan — You're Invited" },
      { property: "og:description", content: "With love and joy, a celebration of two families. The wedding invitation of Anaya Khalid and Muhammad Hassan." },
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
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const invitationRef = useRef<HTMLDivElement>(null);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
  useEffect(() => {
    if (opened) invitationRef.current?.focus({ preventScroll: true });
  }, [opened]);
  function openInvitation() {
    if (opening) return;
    setOpening(true);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    timer.current = setTimeout(() => { setOpened(true); setOpening(false); window.scrollTo(0, 0); }, reduced ? 0 : 1100);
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
        <p className="eyebrow text-muted-foreground">Together with our families</p>
        <h1>Anaya <span>&</span> Hassan</h1>
        <p className="opening-subtitle">A celebration of two families</p>
        <WeddingOrnament />
        <div className="envelope-wrap">
          <div className="envelope-body"><div className="envelope-liner" /></div>
          <div className="envelope-left" /><div className="envelope-right" />
          <div className="envelope-bottom" /><div className="envelope-flap" />
          <Button variant="seal" onClick={openInvitation} disabled={opening} aria-label="Open the wedding invitation">A&H</Button>
          <span className="envelope-monogram">With love, for you</span>
        </div>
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
        <span className="nav-monogram">A&H</span>
        <nav className="nav-links" aria-label="Wedding invitation">
          {[["invitation", "Invitation"], ["baraat", "Baraat"], ["walima", "Walima"], ["rsvp", "RSVP"]].map(([id, label]) => id && <Button key={id} variant="stationery" aria-current={active === id ? "true" : undefined} onClick={() => goTo(id)}>{label}</Button>)}
        </nav>
        <Button className="hidden sm:inline-flex" variant="stationery" size="icon" aria-label="Return to envelope" title="Return to envelope" onClick={() => { setOpened(false); setActive("invitation"); window.scrollTo(0, 0); }}><RotateCcw /></Button>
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
            <h1 className="couple-name">Anaya Khalid</h1>
            <div className="couple-ampersand">&</div>
            <h2 className="couple-name">Muhammad Hassan</h2>
            <p className="celebration-caption">A celebration of two families</p>
            <WeddingOrnament />
            <p className="date-placeholder">[Wedding date to be confirmed]</p>
            <Button variant="stationery" size="icon" className="scroll-cue" aria-label="View the wedding celebrations" onClick={() => goTo("celebrations")}><ArrowDown strokeWidth={1} /></Button>
          </div>
        </section>
        <div id="celebrations" className="event-heading">
          <p className="eyebrow text-gold">Two occasions. One beautiful beginning.</p>
          <h2>The Celebrations</h2>
          <WeddingOrnament />
        </div>
        <div className="event-band">
          <EventSection event="Baraat" urdu="بارات" subtitle="An evening of love & togetherness" />
          <EventSection event="Walima" urdu="ولیمہ" subtitle="A gathering of joy & blessings" />
        </div>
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
        <p>Anaya & Hassan</p>
        <p className="eyebrow">A celebration of two families</p>
        <Button variant="stationery" onClick={() => { setOpened(false); setActive("invitation"); window.scrollTo(0, 0); }}><RotateCcw />Return to envelope</Button>
      </footer>
    </div>
  );
}

function EventSection({ event, urdu, subtitle }: { event: string; urdu: string; subtitle: string }) {
  const id = event.toLowerCase();
  return (
    <section id={id} className={`event-section event-${id}`} aria-labelledby={`${id}-title`}>
      <WeddingOrnament />
      <p className="urdu" lang="ur" dir="rtl">{urdu}</p>
      <h3 id={`${id}-title`}>{event}</h3>
      <p className="event-subtitle">{subtitle}</p>
      <div className="event-details">
        <div className="event-detail"><CalendarDays />[Date to be confirmed]</div>
        <div className="event-detail"><Clock3 />[Time to be confirmed]</div>
        <div className="event-detail"><MapPin />[Venue to be confirmed]</div>
      </div>
      <p className="event-address">[Venue address to be added]</p>
    </section>
  );
}
