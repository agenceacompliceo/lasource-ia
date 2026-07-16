'use client';
import { useEffect, useState } from 'react';

// Modal « Booster une offre » — comportement identique à la référence.
const OPTS = [
  { price: 20, name: '1 semaine', badge: null, desc: '7 jours en tête' },
  { price: 36, name: '2 semaines', badge: 'Populaire', desc: '14 jours · Email candidats matchés' },
  { price: 60, name: '1 mois', badge: 'Meilleure offre', desc: '30 jours · Badge urgence · Suivi hebdo' },
];

export default function BoostModal({ job, onClose }: { job: string | null; onClose: () => void }) {
  const [price, setPrice] = useState(36);

  useEffect(() => {
    document.body.style.overflow = job ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [job]);

  function confirm() {
    onClose();
    const p = price;
    const j = job;
    setTimeout(() => {
      alert('✅ Boost activé pour ' + j + ' — ' + p + ' €\nVotre annonce est maintenant propulsée en tête des résultats !');
    }, 200);
  }

  return (
    <div className={`bmodal-overlay${job ? ' show' : ''}`} id="bmodal" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="bmodal">
        <button className="bmodal-close" onClick={onClose}><svg viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg></button>
        <div style={{ fontSize: 22, marginBottom: 10 }}>🚀</div>
        <h2>Booster <span id="bJobName" style={{ color: 'var(--a)' }}>{job ? `"${job}"` : ''}</span></h2>
        <p>Propulsez cette offre en tête des résultats. Visibilité ×5 auprès des talents IA correspondants.</p>
        <div className="boost-opts">
          {OPTS.map((o) => (
            <label key={o.price} className={`bopt${price === o.price ? ' on' : ''}`} onClick={() => setPrice(o.price)}>
              <input type="radio" name="bm" checked={price === o.price} readOnly />
              <div className="bopt-info">
                <div className="bopt-name">{o.name}{o.badge && <span className="bopt-badge">{o.badge}</span>}</div>
                <div className="bopt-desc">{o.desc}</div>
              </div>
              <div className="bopt-price">{o.price} €</div>
            </label>
          ))}
        </div>
        <div className="bm-total"><span style={{ fontSize: 14, color: 'var(--ink2)' }}>Total</span><div className="bm-total-n" id="bmTot">{price} €</div></div>
        <button className="bm-submit" onClick={confirm}>Activer le boost — <span id="bmTotBtn">{price} €</span></button>
      </div>
    </div>
  );
}
