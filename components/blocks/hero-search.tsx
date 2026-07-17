'use client';
import { useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search, SlidersHorizontal, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

const SUGGESTIONS = [
  { icon: '🤖', name: 'Prompt Engineer',       sub: '247 offres · Profils validés', val: 'Prompt Engineer' },
  { icon: '✍️', name: 'AI Content Manager',    sub: '183 offres · Profils validés', val: 'AI Content Manager' },
  { icon: '⚡', name: 'AI Automation Specialist', sub: '156 offres · Profils validés', val: 'AI Automation' },
  { icon: '📊', name: 'Data Analyst IA',        sub: '98 offres · Profils validés',  val: 'Data Analyst IA' },
];

function FilterChip({ children }: { children: React.ReactNode }) {
  const [on, setOn] = useState(false);
  return (
    <button
      onClick={() => setOn(v => !v)}
      className={cn(
        'inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-all duration-200',
        on
          ? 'bg-orange text-white border-orange'
          : 'bg-white text-gray-500 border-gray-200 hover:border-orange/40 hover:text-orange'
      )}
    >
      {children}
    </button>
  );
}

export function HeroSearch() {
  const router = useRouter();
  const [skill, setSkill] = useState('');
  const [city, setCity] = useState('');
  const [sugOpen, setSugOpen] = useState(false);
  const blurTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  return (
    <div className="w-full max-w-3xl mx-auto">
      {/* Search card */}
      <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-2 flex flex-col md:flex-row">
        {/* Skill field */}
        <div className="relative flex-1 px-4 py-3">
          <label htmlFor="hs-skill" className="block text-[10px] font-bold text-orange tracking-widest uppercase mb-1">
            Quoi ?
          </label>
          <input
            id="hs-skill"
            type="text"
            placeholder="Prompt Engineer, AI Content…"
            autoComplete="off"
            value={skill}
            onChange={e => setSkill(e.target.value)}
            onFocus={() => setSugOpen(true)}
            onBlur={() => { blurTimer.current = setTimeout(() => setSugOpen(false), 200); }}
            className="w-full text-sm text-jet placeholder-gray-400 bg-transparent outline-none"
          />
          {sugOpen && (
            <div className="absolute left-0 right-0 top-full mt-2 bg-white rounded-xl border border-gray-100 shadow-lg z-50 overflow-hidden">
              <div className="px-4 py-2.5 text-[10px] font-bold text-gray-400 uppercase tracking-wider border-b border-gray-50">
                Suggestions populaires
              </div>
              {SUGGESTIONS.map(s => (
                <button
                  key={s.val}
                  className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 text-left"
                  onMouseDown={() => { setSkill(s.val); setSugOpen(false); }}
                >
                  <span className="text-base">{s.icon}</span>
                  <div>
                    <div className="text-sm font-semibold text-jet">{s.name}</div>
                    <div className="text-xs text-gray-400">{s.sub}</div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="hidden md:block w-px bg-gray-100 my-3" />

        {/* City field */}
        <div className="flex-1 px-4 py-3">
          <label htmlFor="hs-city" className="block text-[10px] font-bold text-moonstone tracking-widest uppercase mb-1">
            Où ?
          </label>
          <input
            id="hs-city"
            type="text"
            placeholder="Ville, code postal, Remote…"
            value={city}
            onChange={e => setCity(e.target.value)}
            className="w-full text-sm text-jet placeholder-gray-400 bg-transparent outline-none"
          />
        </div>

        {/* Search button */}
        <button
          onClick={() => router.push('/talents')}
          className="m-1.5 bg-orange hover:bg-orange-dark text-white rounded-xl px-6 py-3 flex items-center gap-2 font-semibold text-sm transition-colors duration-200 shrink-0"
        >
          <Search className="w-4 h-4" />
          <span className="hidden sm:inline">Rechercher</span>
        </button>
      </div>

      {/* Filter chips */}
      <div className="flex flex-wrap items-center gap-2 mt-3 px-1">
        <FilterChip><SlidersHorizontal className="w-3.5 h-3.5" />Filtres</FilterChip>
        <FilterChip>Contrats<ChevronDown className="w-3.5 h-3.5" /></FilterChip>
        <FilterChip>Certifiés Déclic IA<ChevronDown className="w-3.5 h-3.5" /></FilterChip>
        <button className="ml-auto inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold text-orange border border-orange/30 bg-orange/5 hover:bg-orange/10 transition-colors duration-200">
          Créer mon alerte
        </button>
      </div>
    </div>
  );
}
