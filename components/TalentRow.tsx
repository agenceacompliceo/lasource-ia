import type { TalentRowData } from '@/data/candidats';
import { CertBadgeInline, VidBadge, LocPin } from '@/components/badges';
import GoBtn from '@/components/GoBtn';

// Ligne résultat .talent-row (page recherche) — markup identique à la référence.
export default function TalentRow({ t }: { t: TalentRowData }) {
  return (
    <div className={`talent-row${t.featured ? ' feat' : ''}`}>
      {t.featured && <div className="feat-badge">🚀 Profil mis en avant</div>}
      <div className="travwr">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="trav" src={t.avatar} alt="" />
        {t.online && <div className="tron"></div>}
      </div>
      <div className="tr-info">
        <div className="tr-name">
          {t.nom} <CertBadgeInline badge={t.badge} />{t.video && <> <VidBadge /></>}
        </div>
        <div className="tr-role">
          {t.role} · <span className="tr-loc"><LocPin />{t.loc}</span>
          {t.loc2 ? <>{t.loc2Prefix}<span className="tr-loc"><LocPin />{t.loc2}</span></> : t.locSuffix}
        </div>
        <div className="tr-tags">
          {t.tags.map((tag) => <span key={tag} className="tr-tag">{tag}</span>)}
        </div>
      </div>
      <div className="tr-meta">
        <div className="tr-price">{t.prix}</div>
        <div className="tr-dispo">{t.dispo}</div>
        <div className="tr-actions">
          <button className="tr-btn outline">Dossier</button>
          <GoBtn href="/recruteur" className="tr-btn solid">Contacter</GoBtn>
        </div>
      </div>
    </div>
  );
}
