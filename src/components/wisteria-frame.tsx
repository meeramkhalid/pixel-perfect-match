import hangingWisteria from "@/assets/hanging-wisteria.webp.asset.json";
import wisteriaSprig from "@/assets/wisteria-sprig.webp.asset.json";

export function WisteriaFrame({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`wisteria-frame${compact ? " wisteria-frame-compact" : ""}`} aria-hidden="true">
      <svg className="wisteria-arch" viewBox="0 0 600 860" preserveAspectRatio="none">
        <path
          d="M30 840 V200 C30 120 90 80 150 62 C225 40 270 36 300 8 C330 36 375 40 450 62 C510 80 570 120 570 200 V840"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.15"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <img className="wisteria-hanging wisteria-hanging-left" src={hangingWisteria.url} alt="" />
      <img className="wisteria-hanging wisteria-hanging-right" src={hangingWisteria.url} alt="" />
      <img className="wisteria-corner-sprig wisteria-sprig-left" src={wisteriaSprig.url} alt="" />
      <img className="wisteria-corner-sprig wisteria-sprig-right" src={wisteriaSprig.url} alt="" />
    </div>
  );
}
