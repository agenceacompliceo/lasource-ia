import type { Badge } from '@/data/candidats';

// Petits éléments partagés — SVG identiques à la référence.
export const ShieldSvg = () => (
  <svg viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><polyline points="9 12 11 14 15 10" /></svg>
);

export const VidBadge = ({ label = 'Vidéo' }: { label?: string }) => (
  <span className="vidbadge">
    <svg viewBox="0 0 24 24"><polygon points="23 7 16 12 23 17 23 7" /><rect x="1" y="5" width="15" height="14" rx="2" ry="2" /></svg>
    {label}
  </span>
);

// Badge certification carte (grand format .cb)
export const CertBadge = ({ badge }: { badge: Badge }) => (
  <div className={`cb ${badge === 'cert' ? 'blue' : 'gold'}`}>
    <div className="cbico"><ShieldSvg /></div>
    <span className="cbt">{badge === 'cert' ? 'Déclic IA' : 'Évalué'}</span>
  </div>
);

// Badge certification inline (lignes talents — petit format)
export const CertBadgeInline = ({ badge }: { badge: Badge }) => (
  <div className={`cb ${badge === 'cert' ? 'blue' : 'gold'}`} style={{ padding: '2px 9px 2px 3px', fontSize: 11, display: 'inline-flex' }}>
    <div className="cbico" style={{ width: 17, height: 17 }}><ShieldSvg /></div>
    {badge === 'cert'
      ? <span className="cbt">Déclic IA</span>
      : <span className="cbt" style={{ color: '#9C3D12' }}>Évalué</span>}
  </div>
);

export const LocPin = () => (
  <svg viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>
);
