'use client';
import { useRouter } from 'next/navigation';
import type { CSSProperties, ReactNode } from 'react';

// Équivalent des `onclick="go('…')"` de la référence : même balise, mêmes classes,
// navigation Next à la place. `as` permet de garder le tag d'origine (button/span/a/div).
export default function GoBtn({ href, className, style, children, as = 'button' }: {
  href: string; className?: string; style?: CSSProperties; children: ReactNode;
  as?: 'button' | 'span' | 'a' | 'div';
}) {
  const router = useRouter();
  const Tag = as;
  return (
    <Tag className={className} style={style} onClick={() => router.push(href)}>
      {children}
    </Tag>
  );
}
