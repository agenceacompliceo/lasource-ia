'use client';
import { useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import CityInput from '@/components/CityInput';

// Barre de recherche du hero (Quoi ?/Où ?) + suggestions + chips de filtres — identique à la référence.
const SUGGESTIONS = [
  { icon: '🤖', name: 'Prompt Engineer', sub: '247 offres · Profils validés', val: 'Prompt Engineer' },
  { icon: '✍️', name: 'AI Content Manager', sub: '183 offres · Profils validés', val: 'AI Content Manager' },
  { icon: '⚡', name: 'AI Automation Specialist', sub: '156 offres · Profils validés', val: 'AI Automation' },
  { icon: '📊', name: 'Data Analyst IA', sub: '98 offres · Profils validés', val: 'Data Analyst IA' },
];

function FChip({ children }: { children: React.ReactNode }) {
  const [on, setOn] = useState(false);
  return <button className={`fchip${on ? ' on' : ''}`} onClick={() => setOn(o => !o)}>{children}</button>;
}

export default function HomeSearch() {
  const router = useRouter();
  const [skill, setSkill] = useState('');
  const [sug, setSug] = useState(false);
  const blurT = useRef<ReturnType<typeof setTimeout> | null>(null);

  return (
    <div className="sbwrap" id="mainsb">
      <div className="sb">
        <div className="sbrow">
          <div className="sbq">
            <div className="sblbl">Quoi ?</div>
            <input
              type="text" id="hSkill" placeholder="Prompt Engineer, AI Content…" autoComplete="off"
              value={skill} onChange={(e) => setSkill(e.target.value)}
              onFocus={() => setSug(true)}
              onBlur={() => { blurT.current = setTimeout(() => setSug(false), 200); }}
            />
            <div className={`sug${sug ? ' on' : ''}`} id="hSug">
              <div className="sugl">Suggestions populaires</div>
              {SUGGESTIONS.map((s) => (
                <div key={s.val} className="sugi" onMouseDown={() => { setSkill(s.val); setSug(false); }}>
                  <div className="sugio">{s.icon}</div>
                  <div>
                    <div style={{ fontSize: 14, color: 'var(--ink)' }}>{s.name}</div>
                    <div style={{ fontSize: 12, color: '#9CA3AF' }}>{s.sub}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="sbo">
            <div className="sblbl">Où ?</div>
            <CityInput className="cityac" placeholder="Ville, code postal, Remote…" />
          </div>
          <button className="sbtn" onClick={() => router.push('/talents')}>
            <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" /></svg>
          </button>
        </div>
      </div>
      <div className="hfil">
        <FChip><svg viewBox="0 0 24 24"><line x1="4" y1="6" x2="20" y2="6" /><line x1="8" y1="12" x2="16" y2="12" /><line x1="11" y1="18" x2="13" y2="18" /></svg>Filtres</FChip>
        <FChip>Contrats <svg viewBox="0 0 24 24"><polyline points="6 9 12 15 18 9" /></svg></FChip>
        <FChip>Certifiés Déclic IA <svg viewBox="0 0 24 24"><polyline points="6 9 12 15 18 9" /></svg></FChip>
        <button className="falert">Créer mon alerte</button>
      </div>
    </div>
  );
}
