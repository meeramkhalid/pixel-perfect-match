type Side = "left" | "right";

function Lantern({ side }: { side: Side }) {
  const gold = "url(#baraat-gold-" + side + ")";
  const light = "url(#baraat-light-" + side + ")";
  return (
    <div className={"baraat-lantern baraat-lantern-" + side}>
      <span className="baraat-glow" />
      <svg viewBox="0 0 60 150" width="52" height="130">
        <defs>
          <linearGradient id={"baraat-gold-" + side} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#fbeaa8" />
            <stop offset=".5" stopColor="#d9a93c" />
            <stop offset="1" stopColor="#8a5f14" />
          </linearGradient>
          <radialGradient id={"baraat-light-" + side} cx=".5" cy=".5" r=".6">
            <stop offset="0" stopColor="#fffbe0" />
            <stop offset=".45" stopColor="#ffd27a" />
            <stop offset="1" stopColor="#b9731c" />
          </radialGradient>
        </defs>
        <line x1="30" y1="0" x2="30" y2="22" stroke={gold} strokeWidth="1.6" />
        <circle cx="30" cy="22" r="3.4" fill="none" stroke={gold} strokeWidth="1.6" />
        <path d="M17 36 Q30 14 43 36 Z" fill={gold} />
        <path d="M15 36 H45 L49 45 H11 Z" fill={gold} />
        <path d="M14 45 H46 L42 106 H18 Z" fill={light} />
        <path d="M14 45 L18 106 M46 45 L42 106 M30 45 V106" stroke={gold} strokeWidth="1.8" fill="none" />
        <ellipse cx="30" cy="76" rx="4.5" ry="11" fill="#fffdf0" opacity=".9" />
        <path d="M15 106 H45 L40 116 H20 Z" fill={gold} />
        <path d="M30 116 L25.5 132 L30 148 L34.5 132 Z" fill={gold} />
      </svg>
    </div>
  );
}

function Sprig({ side }: { side: Side }) {
  return (
    <svg className={"baraat-sprig baraat-sprig-" + side} viewBox="0 0 70 90" width="58" height="75">
      <path d="M6 88 C16 62 26 40 46 8" fill="none" stroke="#d9c7a0" strokeWidth="1.2" opacity=".75" />
      <g fill="#d9c7a0" opacity=".7">
        <ellipse cx="18" cy="64" rx="9" ry="3.6" transform="rotate(-30 18 64)" />
        <ellipse cx="30" cy="46" rx="8" ry="3.2" transform="rotate(-55 30 46)" />
        <ellipse cx="22" cy="40" rx="8" ry="3.2" transform="rotate(20 22 40)" />
        <ellipse cx="38" cy="26" rx="7" ry="3" transform="rotate(-70 38 26)" />
        <circle cx="44" cy="12" r="2.6" />
        <circle cx="40" cy="18" r="2" />
      </g>
    </svg>
  );
}

export function BaraatFrame() {
  return (
    <div className="baraat-frame" aria-hidden="true">
      <svg className="baraat-lines" viewBox="0 0 400 820" preserveAspectRatio="none">
        <path d="M14 820 V250 C14 160 92 126 150 96 C182 78 196 48 200 12 C204 48 218 78 250 96 C308 126 386 160 386 250 V820" />
        <path d="M26 820 V252 C26 170 98 138 156 108 C190 90 202 66 200 36 C198 66 210 90 244 108 C302 138 374 170 374 252 V820" />
      </svg>
      <Lantern side="left" />
      <Lantern side="right" />
      <Sprig side="left" />
      <Sprig side="right" />
    </div>
  );
}
