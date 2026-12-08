import hangingWisteria from "@/assets/hanging-wisteria.webp.asset.json";
import wisteriaSprig from "@/assets/wisteria-sprig.webp.asset.json";

export function WisteriaFrame({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`wisteria-frame${compact ? " wisteria-frame-compact" : ""}`} aria-hidden="true">
      <svg className="wisteria-arch" viewBox="0 0 600 860" preserveAspectRatio="none">
        <path
          d="M30 840 V250 C30 196 104 160 172 140 C232 122 272 80 300 24 C328 80 368 122 428 140 C496 160 570 196 570 250 V840"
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
