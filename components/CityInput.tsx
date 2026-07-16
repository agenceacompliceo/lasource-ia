'use client';
import { useRef, useState, type CSSProperties } from 'react';
import { VILLES } from '@/data/villes';

// Autocomplete villes — reproduit le markup .cdrop/.ci de la référence.
export default function CityInput({ className, style, placeholder, wrapStyle }: {
  className?: string; style?: CSSProperties; placeholder: string; wrapStyle?: CSSProperties;
}) {
  const [value, setValue] = useState('');
  const [open, setOpen] = useState(false);
  const blurT = useRef<ReturnType<typeof setTimeout> | null>(null);

  const q = value.toLowerCase().trim();
  const matches = q
    ? VILLES.filter((c) => c.n.toLowerCase().indexOf(q) === 0 || (c.cp && c.cp.indexOf(q) === 0) || c.n.toLowerCase().indexOf(q) > -1).slice(0, 7)
    : [];
  const show = open && matches.length > 0;

  return (
    <div style={{ position: 'relative', flex: 1, ...wrapStyle }}>
      <input
        type="text" className={className} style={style} placeholder={placeholder} autoComplete="off"
        value={value}
        onChange={(e) => { setValue(e.target.value); setOpen(true); }}
        onFocus={() => { if (value) setOpen(true); }}
        onBlur={() => { blurT.current = setTimeout(() => setOpen(false), 180); }}
      />
      <div className={`cdrop${show ? ' on' : ''}`}>
        {matches.map((c) => (
          <div key={c.n} className="ci" onMouseDown={() => { setValue(c.n); setOpen(false); }}>
            <svg viewBox="0 0 24 24" style={{ width: 13, height: 13, stroke: 'var(--a)', fill: 'none', strokeWidth: 2, flexShrink: 0 }}>
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" />
            </svg>
            {c.n}{c.cp ? <span>{c.cp}</span> : null}
          </div>
        ))}
      </div>
    </div>
  );
}
