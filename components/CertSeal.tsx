// Sceau « CERTIFIÉ IA · LA SOURCE IA » — SVG identique à la référence.
// `suffix` rend les ids uniques (A = page formation, B = carte home).
export default function CertSeal({ suffix, className }: { suffix: string; className: string }) {
  return (
    <svg className={className} viewBox="0 0 140 140" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id={`csG${suffix}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F59E5C" />
          <stop offset=".55" stopColor="#EE6C29" />
          <stop offset="1" stopColor="#C9521A" />
        </linearGradient>
        <path id={`csTop${suffix}`} d="M 24 70 A 46 46 0 0 1 116 70" />
        <path id={`csBot${suffix}`} d="M 116 70 A 46 46 0 0 1 24 70" />
      </defs>
      <circle cx="70" cy="70" r="67" fill="#282B2B" />
      <circle cx="70" cy="70" r="67" fill="none" stroke={`url(#csG${suffix})`} strokeWidth="2" />
      <circle className={`csring${suffix}`} cx="70" cy="70" r="60" fill="none" stroke="#7AA6B3" strokeOpacity=".5" strokeWidth="1" strokeDasharray="2 5" />
      <text fontFamily="Outfit,sans-serif" fontSize="11.5" fontWeight="800" letterSpacing="2.5" fill="#fff">
        <textPath href={`#csTop${suffix}`} startOffset="50%" textAnchor="middle">CERTIFIÉ IA</textPath>
      </text>
      <text fontFamily="Outfit,sans-serif" fontSize="9.5" fontWeight="700" letterSpacing="3" fill="#7AA6B3">
        <textPath href={`#csBot${suffix}`} startOffset="50%" textAnchor="middle">LA SOURCE IA</textPath>
      </text>
      <g fill="#EE6C29"><circle cx="22.5" cy="70" r="2.2" /><circle cx="117.5" cy="70" r="2.2" /></g>
      {/* emblème central : goutte + cerveau + check */}
      <g transform="translate(70 68)">
        <path d="M0 -26C0 -26 -15 -6 -15 5a15 15 0 0 0 30 0C15 -6 0 -26 0 -26Z" fill={`url(#csG${suffix})`} />
        <path d="M-7 3 A7 7 0 0 0 7 3" fill="none" stroke="#fff" strokeOpacity=".55" strokeWidth="1.4" />
        <path d="M-5 -2 L-1 3 L7 -7" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  );
}
