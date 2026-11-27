import { Button } from "@/components/ui/button";
import { WeddingOrnament } from "@/components/wedding-ornament";
import stationery from "@/assets/wedding-stationery.png.asset.json";
import flowers from "@/assets/lilac-corner-flowers.webp.asset.json";
import floralSeal from "@/assets/floral-wax-seal.webp.asset.json";

function EnvelopeFiligree() {
  return (
    <svg className="envelope-filigree" viewBox="0 0 600 380" fill="none" aria-hidden="true">
      <rect x="12" y="12" width="576" height="356" rx="2" />
      <rect x="19" y="19" width="562" height="342" rx="2" />
      {["", "translate(600 0) scale(-1 1)", "translate(0 380) scale(1 -1)", "translate(600 380) scale(-1 -1)"].map((transform) => (
        <g key={transform} transform={transform}>
          <path d="M27 85V27h58M32 72c0-24 17-40 40-40M35 58c10 0 23-13 23-23-13 0-23 10-23 23Z" />
          <path d="M29 91c23-8 32-30 26-43 18 5 38-2 46-19M43 79c7-17 20-20 26-15-1 10-11 14-26 15ZM78 43c-17 7-20 20-15 26 10-1 14-11 15-26Z" />
          <circle cx="34" cy="34" r="3" /><path d="m93 21 6 6-6 6-6-6 6-6Zm-72 72 6 6 6-6-6-6-6 6Z" />
        </g>
      ))}
      <path d="M235 22h47l18-10 18 10h47M235 358h47l18 10 18-10h47" />
    </svg>
  );
}

export function WeddingEnvelope({ opening, onOpen }: { opening: boolean; onOpen: () => void }) {
  return (
    <div className="envelope-stage">
      <div className="envelope-wrap">
        <div className="envelope-body"><div className="envelope-liner" /></div>
        <div className="emerging-card" aria-hidden="true">
          <img src={stationery.url} className="stationery-art" alt="" />
          <div className="emerging-card-content">
            <WeddingOrnament />
            <p className="eyebrow">The wedding of</p>
            <p className="card-couple">Muhammad Hassan<span>&</span>Anaya Khalid</p>
            <p className="card-blessing">A celebration of two families</p>
            <WeddingOrnament />
          </div>
        </div>
        <div className="envelope-left" /><div className="envelope-right" />
        <div className="envelope-bottom" />
        <div className="envelope-flap"><div className="flap-ornament"><WeddingOrnament /></div></div>
        <EnvelopeFiligree />
        <Button variant="invitation" className="envelope-tap" onClick={onOpen} disabled={opening} aria-label="Open the wedding invitation">
          <span className="wax-seal"><img src={floralSeal.url} alt="" className="floral-seal-art" /></span>
        </Button>
      </div>
      <img src={flowers.url} className="envelope-flowers envelope-flowers-back envelope-flowers-top" alt="" />
      <img src={flowers.url} className="envelope-flowers envelope-flowers-back envelope-flowers-bottom" alt="" />
      <img src={flowers.url} className="envelope-flowers envelope-flowers-front envelope-flowers-top" alt="" />
      <img src={flowers.url} className="envelope-flowers envelope-flowers-front envelope-flowers-bottom" alt="" />
    </div>
  );
}