import hangingWisteria from "@/assets/hanging-wisteria.webp.asset.json";
import wisteriaSprig from "@/assets/wisteria-sprig.webp.asset.json";

export function WisteriaFrame({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`wisteria-frame${compact ? " wisteria-frame-compact" : ""}`} aria-hidden="true">
      <svg className="wisteria-arch" viewBox="0 0 600 860" preserveAspectRatio="none">
        <path
          d="M70 840 V340 C70 305 92 280 125 268 C105 224 128 184 174 180 C162 132 202 100 246 116 C250 76 275 54 300 24 C325 54 350 76 354 116 C398 100 438 132 426 180 C472 184 495 224 475 268 C508 280 530 305 530 340 V840"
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
