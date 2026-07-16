'use client';
import { useState } from 'react';
import CityInput from '@/components/CityInput';
import TalentRow from '@/components/TalentRow';
import { TALENTS } from '@/data/candidats';

const FTAGS = ['Tous les profils', 'Certifiés Déclic IA', 'Avec vidéo 📹', 'Disponible maintenant', 'CDI', 'CDD', 'Freelance', 'Remote OK'];

export default function TalentsPage() {
  const [tags, setTags] = useState<boolean[]>(FTAGS.map((_, i) => i === 0));
  const [tjm, setTjm] = useState(600);

  return (
    <div className="page active" id="p-talents-search">
      <div className="search-page">
        <div className="search-top">
          <div className="search-bar">
            <div className="search-field">
              <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" /></svg>
              <input type="text" id="searchInp" placeholder="Prompt Engineer, AI Content, RAG, Make…" defaultValue="Prompt Engineer" />
            </div>
            <div className="search-sep"></div>
            <div className="search-field" style={{ maxWidth: 190 }}>
              <svg viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>
              <CityInput className="cityac" placeholder="Ville, code postal, Remote…" />
            </div>
            <button className="search-go">Rechercher</button>
          </div>
          <div className="filters-bar">
            <span className="flt-label">Filtres :</span>
            {FTAGS.map((label, i) => (
              <div key={label} className={`ftag${tags[i] ? ' on' : ''}`}
                onClick={() => setTags((t) => t.map((v, j) => (j === i ? !v : v)))}>
                {label}
              </div>
            ))}
          </div>
        </div>
        <div className="search-layout">
          <div className="search-sidebar">
            <div className="sf-title">Filtres avancés</div>
            <div className="sf-group">
              <div className="sf-group-lbl">Localisation</div>
              <CityInput className="cityac sf-cityinp" placeholder="Filtrer par ville…"
                style={{ width: '100%', border: '1.5px solid var(--bd)', borderRadius: 9, padding: '8px 11px', fontSize: 13, marginBottom: 8, outline: 'none' }} />
              <label className="sf-opt"><input type="checkbox" /><span className="sf-opt-lbl">Paris / Île-de-France</span></label>
              <label className="sf-opt"><input type="checkbox" /><span className="sf-opt-lbl">Lyon</span></label>
              <label className="sf-opt"><input type="checkbox" /><span className="sf-opt-lbl">Marseille</span></label>
              <label className="sf-opt"><input type="checkbox" /><span className="sf-opt-lbl">Bordeaux</span></label>
              <label className="sf-opt"><input type="checkbox" /><span className="sf-opt-lbl">Toulouse</span></label>
              <label className="sf-opt"><input type="checkbox" /><span className="sf-opt-lbl">Nantes</span></label>
              <label className="sf-opt"><input type="checkbox" /><span className="sf-opt-lbl">Lille</span></label>
              <label className="sf-opt"><input type="checkbox" defaultChecked /><span className="sf-opt-lbl">100% Remote</span></label>
            </div>
            <div className="sf-group">
              <div className="sf-group-lbl">Type de contrat</div>
              <label className="sf-opt"><input type="checkbox" defaultChecked /><span className="sf-opt-lbl">CDI</span></label>
              <label className="sf-opt"><input type="checkbox" defaultChecked /><span className="sf-opt-lbl">CDD</span></label>
              <label className="sf-opt"><input type="checkbox" defaultChecked /><span className="sf-opt-lbl">Freelance</span></label>
              <label className="sf-opt"><input type="checkbox" /><span className="sf-opt-lbl">Alternance</span></label>
            </div>
            <div className="sf-group">
              <div className="sf-group-lbl">Certification</div>
              <label className="sf-opt"><input type="checkbox" /><span className="sf-opt-lbl">Certifié Déclic IA uniquement</span></label>
              <label className="sf-opt"><input type="checkbox" defaultChecked /><span className="sf-opt-lbl">Profil évalué</span></label>
              <label className="sf-opt"><input type="checkbox" defaultChecked /><span className="sf-opt-lbl">Avec vidéo de présentation</span></label>
            </div>
            <div className="sf-group">
              <div className="sf-group-lbl">TJM max (freelance)</div>
              <input type="range" className="sf-range" min={200} max={1000} value={tjm} onChange={(e) => setTjm(Number(e.target.value))} />
              <div className="sf-range-lbls"><span>200 €/j</span><span><span id="tjmV">{tjm}</span> €/j</span></div>
            </div>
            <div className="sf-group">
              <div className="sf-group-lbl">Disponibilité</div>
              <label className="sf-opt"><input type="checkbox" defaultChecked /><span className="sf-opt-lbl">Disponible maintenant</span></label>
              <label className="sf-opt"><input type="checkbox" /><span className="sf-opt-lbl">Dans 1 mois</span></label>
              <label className="sf-opt"><input type="checkbox" /><span className="sf-opt-lbl">Dans 2+ mois</span></label>
            </div>
          </div>
          <div className="search-results">
            <div className="results-header">
              <div className="results-count"><b>134 profils</b> dans toute la France · <span style={{ color: 'var(--a)', fontWeight: 600 }}>11 villes</span></div>
              <select className="results-sort" defaultValue="Pertinence"><option>Pertinence</option><option>Disponibilité</option><option>TJM croissant</option><option>TJM décroissant</option></select>
            </div>
            {TALENTS.map((t) => <TalentRow key={t.nom} t={t} />)}
          </div>
        </div>
      </div>
    </div>
  );
}
