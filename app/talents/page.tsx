'use client';
import { useState } from 'react';
import { Search, SlidersHorizontal, MapPin } from 'lucide-react';
import CityInput from '@/components/CityInput';
import { TalentRow } from '@/components/blocks/talent-row';
import { TALENTS } from '@/data/candidats';
import { cn } from '@/lib/utils';

const FILTER_TAGS = [
  'Tous les profils',
  'Certifiés Déclic IA',
  'Avec vidéo',
  'Disponible maintenant',
  'CDI',
  'CDD',
  'Freelance',
  'Remote OK',
];

const LOCS = [
  'Paris / Île-de-France',
  'Lyon',
  'Marseille',
  'Bordeaux',
  'Toulouse',
  'Nantes',
  'Lille',
  '100% Remote',
];

const CONTRATS = ['CDI', 'CDD', 'Freelance', 'Alternance'];

export default function TalentsPage() {
  const [activeTag, setActiveTag] = useState(0);
  const [skill, setSkill] = useState('Prompt Engineer');
  const [tjm, setTjm] = useState(600);

  return (
    <div className="pt-[68px] min-h-screen bg-[#F6F3EF]">
      {/* Sticky search bar */}
      <div className="sticky top-[68px] z-30 bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-site mx-auto px-5 py-3 flex flex-col sm:flex-row gap-3">
          {/* Skill input */}
          <div className="flex-1 flex items-center gap-3 bg-gray-50 rounded-xl px-4 py-2.5 border border-gray-200 focus-within:border-orange focus-within:ring-2 focus-within:ring-orange/10 transition-all">
            <Search className="w-4 h-4 text-gray-400 shrink-0" />
            <input
              type="text"
              value={skill}
              onChange={(e) => setSkill(e.target.value)}
              placeholder="Prompt Engineer, AI Content, RAG…"
              className="flex-1 text-sm text-jet placeholder-gray-400 bg-transparent outline-none"
            />
          </div>

          {/* City input */}
          <div className="sm:w-52 flex items-center gap-3 bg-gray-50 rounded-xl px-4 py-2.5 border border-gray-200 focus-within:border-orange focus-within:ring-2 focus-within:ring-orange/10 transition-all">
            <MapPin className="w-4 h-4 text-gray-400 shrink-0" />
            <CityInput placeholder="Ville, code postal, Remote…" className="text-sm" />
          </div>

          <button className="shrink-0 bg-orange hover:bg-orange-dark text-white rounded-xl px-6 py-2.5 text-sm font-semibold transition-colors duration-200">
            Rechercher
          </button>
        </div>

        {/* Filter tags */}
        <div className="max-w-site mx-auto px-5 pb-3 flex gap-2 overflow-x-auto scrollbar-none">
          <SlidersHorizontal className="w-4 h-4 text-gray-400 mt-1 shrink-0" />
          {FILTER_TAGS.map((label, i) => (
            <button
              key={label}
              onClick={() => setActiveTag(i)}
              className={cn(
                'shrink-0 px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-all duration-200',
                activeTag === i
                  ? 'bg-orange text-white border-orange'
                  : 'bg-white text-gray-500 border-gray-200 hover:border-orange/40 hover:text-orange',
              )}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Layout */}
      <div className="max-w-site mx-auto px-5 py-8 flex gap-6 items-start">
        {/* Sidebar */}
        <aside className="hidden lg:block w-60 shrink-0 bg-white rounded-2xl border border-gray-100 shadow-sm p-5 sticky top-[152px]">
          <p className="text-xs font-bold text-jet uppercase tracking-wider mb-4">Filtres avancés</p>

          {/* Localisation */}
          <div className="mb-5">
            <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider mb-2">Localisation</p>
            <div className="mb-2">
              <CityInput
                placeholder="Filtrer par ville…"
                wrapStyle={{ width: '100%' }}
                className="w-full text-xs border border-gray-200 rounded-lg px-3 py-2 text-jet placeholder-gray-400 outline-none focus:border-orange"
              />
            </div>
            <div className="space-y-1.5">
              {LOCS.map((loc) => (
                <label key={loc} className="flex items-center gap-2 cursor-pointer text-xs text-gray-600 hover:text-jet">
                  <input type="checkbox" defaultChecked={loc === '100% Remote'} className="accent-orange w-3.5 h-3.5" />
                  {loc}
                </label>
              ))}
            </div>
          </div>

          {/* Contrats */}
          <div className="mb-5">
            <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider mb-2">Type de contrat</p>
            <div className="space-y-1.5">
              {CONTRATS.map((c) => (
                <label key={c} className="flex items-center gap-2 cursor-pointer text-xs text-gray-600 hover:text-jet">
                  <input type="checkbox" defaultChecked={['CDI', 'CDD', 'Freelance'].includes(c)} className="accent-orange w-3.5 h-3.5" />
                  {c}
                </label>
              ))}
            </div>
          </div>

          {/* Certification */}
          <div className="mb-5">
            <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider mb-2">Certification</p>
            <div className="space-y-1.5">
              {['Certifié Déclic IA uniquement', 'Profil évalué', 'Avec vidéo de présentation'].map((c) => (
                <label key={c} className="flex items-center gap-2 cursor-pointer text-xs text-gray-600 hover:text-jet">
                  <input type="checkbox" defaultChecked={c !== 'Certifié Déclic IA uniquement'} className="accent-orange w-3.5 h-3.5" />
                  {c}
                </label>
              ))}
            </div>
          </div>

          {/* TJM */}
          <div>
            <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider mb-2">TJM max (freelance)</p>
            <input
              type="range"
              min={200}
              max={1000}
              value={tjm}
              onChange={(e) => setTjm(Number(e.target.value))}
              className="w-full accent-orange h-1.5"
            />
            <div className="flex justify-between text-[10px] text-gray-400 mt-1">
              <span>200 €/j</span>
              <span className="font-semibold text-orange">{tjm} €/j</span>
            </div>
          </div>
        </aside>

        {/* Results */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-5">
            <p className="text-sm text-gray-500">
              <span className="font-display font-black text-jet">134 profils</span> dans toute la France ·{' '}
              <span className="text-orange font-semibold">11 villes</span>
            </p>
            <select className="text-xs border border-gray-200 rounded-lg px-3 py-1.5 text-gray-600 outline-none focus:border-orange bg-white">
              <option>Pertinence</option>
              <option>Disponibilité</option>
              <option>TJM croissant</option>
              <option>TJM décroissant</option>
            </select>
          </div>

          <div className="space-y-3">
            {TALENTS.map((t) => (
              <TalentRow key={t.nom} t={t} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
