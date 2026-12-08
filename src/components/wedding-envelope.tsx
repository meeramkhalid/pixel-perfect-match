import type React from "react";
import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { WeddingOrnament } from "@/components/wedding-ornament";
import stationery from "@/assets/wedding-stationery.png.asset.json";
import flowers from "@/assets/lilac-corner-flowers.webp.asset.json";
import cotton from "@/assets/cotton-paper.webp.asset.json";
import floralSeal from "@/assets/floral-wax-seal.webp.asset.json";

export function WeddingEnvelope({ opening, onOpen }: { opening: boolean; onOpen: () => void }) {
  const stageRef = useRef<HTMLDivElement>(null);
  // Parallax: expose pointer position (-1..1) as --px/--py so each flower layer can shift by its own depth.
  useEffect(() => {
    const el = stageRef.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const set = (x: number, y: number) => { el.style.setProperty("--px", x.toFixed(3)); el.style.setProperty("--py", y.toFixed(3)); };
    const move = (e: PointerEvent) => set((e.clientX / window.innerWidth - 0.5) * 2, (e.clientY / window.innerHeight - 0.5) * 2);
    const reset = () => set(0, 0);
    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", reset);
    return () => { window.removeEventListener("pointermove", move); document.removeEventListener("pointerleave", reset); };
  }, []);
  return (
    <div ref={stageRef} className="envelope-stage" style={{ "--cotton": `url(${cotton.url})` } as React.CSSProperties}>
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
        <div className="envelope-pockets">
          <div className="envelope-left" /><div className="envelope-right" />
          <div className="envelope-bottom" />
        </div>
        <div className="flap-shadow" />
        <div className="envelope-flap" />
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
