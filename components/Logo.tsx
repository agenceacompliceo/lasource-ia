import type { CSSProperties } from 'react';

// Goutte La Source IA — SVG identique à la référence. `gradId` doit être unique par instance.
export default function Logo({ gradId, style }: { gradId: string; style?: CSSProperties }) {
  return (
    <div className="logo-ico" style={style}>
      <svg viewBox="0 0 32 38">
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#F59E5C" />
            <stop offset=".5" stopColor="#EE6C29" />
            <stop offset="1" stopColor="#C9521A" />
          </linearGradient>
        </defs>
        <path d="M16 2C16 2 5 16.5 5 25a11 11 0 0 0 22 0C27 16.5 16 2 16 2Z" fill={`url(#${gradId})`} />
        <ellipse cx="16" cy="27" rx="5.4" ry="2.3" fill="none" stroke="#fff" strokeOpacity=".9" strokeWidth="1.6" />
        <ellipse cx="16" cy="27" rx="9" ry="3.9" fill="none" stroke="#fff" strokeOpacity=".34" strokeWidth="1.2" />
        <circle cx="13" cy="19" r="2.3" fill="#fff" fillOpacity=".92" />
      </svg>
    </div>
  );
}
