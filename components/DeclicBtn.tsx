'use client';
import type { CSSProperties, ReactNode } from 'react';

// Redirection vers le partenaire de formation Déclic IA (identique à goDeclic() de la référence).
const DECLIC_URL = 'https://www.declic-ia.fr';

export default function DeclicBtn({ className, style, children }: {
  className?: string; style?: CSSProperties; children: ReactNode;
}) {
  return (
    <button className={className} style={style} onClick={() => window.open(DECLIC_URL, '_blank', 'noopener')}>
      {children}
    </button>
  );
}
