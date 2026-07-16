import type { ProfilCard } from '@/data/candidats';
import { CertBadge, VidBadge } from '@/components/badges';

const DBG: Record<string, string> = { CDI: 'cdi', CDD: 'cdd', Freelance: 'fr' };

// Carte profil .pcard — `variant="home"` (verrou 🔒) ou `variant="dash"` (boutons d'action).
export default function TalentCard({ p, variant = 'home', rv = false }: {
  p: ProfilCard; variant?: 'home' | 'dash'; rv?: boolean;
}) {
  const tags = variant === 'dash' && p.tagsDash ? p.tagsDash : p.tags;
  return (
    <div className={`pcard${rv ? ' rv' : ''}`}>
      <div className="pshine"></div>
      <div className="ptop">
        <div className="avwr">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="av" src={p.avatar} alt="" />
          {p.statut && <div className={`avst ${p.statut}`}></div>}
        </div>
        <div>
          <div className="pn">{p.nom}</div>
          <div className="pr">{p.role}</div>
        </div>
      </div>
      <div className="cbwrap">
        <CertBadge badge={p.badge} />
        {p.video && <VidBadge />}
      </div>
      <div className="drow">
        {p.contrats.map((c) => <span key={c} className={`dbg ${DBG[c]}`}>{c}</span>)}
      </div>
      <div className="ptags">
        {tags.map((t) => <span key={t} className="ptag">{t}</span>)}
      </div>
      <div className="pfoot">
        <div className="pdis">Dispo <b>{p.dispo}</b></div>
        <div className="pprc">{p.prix}</div>
      </div>
      {variant === 'home' ? (
        <div className="plk">🔒 Connectez-vous pour voir le profil complet</div>
      ) : (
        <div style={{ display: 'flex', gap: 6, marginTop: 8 }}>
          <button className="tr-btn outline" style={{ flex: 1 }}>Dossier</button>
          <button className="tr-btn solid" style={{ flex: 1 }}>Contacter</button>
        </div>
      )}
    </div>
  );
}
