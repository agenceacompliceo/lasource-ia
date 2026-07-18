'use client';
import { useRef, useState, type CSSProperties } from 'react';
import { MapPin } from 'lucide-react';
import { VILLES } from '@/data/villes';
import { cn } from '@/lib/utils';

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
    <div className={cn('relative', !wrapStyle && 'flex-1')} style={wrapStyle}>
      <input
        type="text"
        className={cn('w-full text-sm text-jet placeholder-gray-400 bg-transparent outline-none', className)}
        style={style}
        placeholder={placeholder}
        autoComplete="off"
        value={value}
        onChange={(e) => { setValue(e.target.value); setOpen(true); }}
        onFocus={() => { if (value) setOpen(true); }}
        onBlur={() => { blurT.current = setTimeout(() => setOpen(false), 180); }}
      />
      {show && (
        <div className="absolute left-0 right-0 top-full mt-1.5 bg-white rounded-xl border border-gray-100 shadow-lg z-50 overflow-hidden">
          {matches.map((c) => (
            <div
              key={c.n}
              className="flex items-center gap-2.5 px-3 py-2.5 hover:bg-gray-50 cursor-pointer text-sm text-jet"
              onMouseDown={() => { setValue(c.n); setOpen(false); }}
            >
              <MapPin className="w-3.5 h-3.5 text-orange shrink-0" />
              <span>
                {c.n}
                {c.cp && <span className="text-gray-400 ml-1 text-xs">{c.cp}</span>}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
