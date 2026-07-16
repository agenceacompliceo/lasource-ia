'use client';
import { useEffect, useRef } from 'react';

// Bandeau de compteurs animés (850+, 320+, 1247+, 94%) — identique à la référence.
function animC(el: HTMLElement | null, target: number, suffix: string, dur: number) {
  if (!el) return;
  let s: number | null = null;
  const step = (ts: number) => {
    if (!s) s = ts;
    const p = Math.min((ts - s) / dur, 1), v = Math.floor(p * target);
    el.textContent = (v >= 1000 ? (v / 1000).toFixed(1) + 'k' : v) + suffix;
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

export default function StatsBand() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          animC(document.getElementById('s1'), 850, '+', 2000);
          animC(document.getElementById('s2'), 320, '+', 2000);
          animC(document.getElementById('s3'), 1247, '+', 2000);
          animC(document.getElementById('s4'), 94, '%', 2000);
          obs.disconnect();
        }
      });
    }, { threshold: 0.3 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div className="sband" ref={ref}>
      <div className="scard"><div className="snum" id="s1">0</div><div className="slbl">Talents évalués et validés</div></div>
      <div className="scard"><div className="snum" id="s2">0</div><div className="slbl">Entreprises partenaires</div></div>
      <div className="scard"><div className="snum" id="s3">0</div><div className="slbl">Offres publiées</div></div>
      <div className="scard"><div className="snum" id="s4">0%</div><div className="slbl">Taux de satisfaction recruteur</div></div>
    </div>
  );
}
