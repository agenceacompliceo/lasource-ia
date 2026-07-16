'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

// Scroll reveal identique à la référence : les .rv deviennent .vis avec un décalage
// de 80ms entre frères. Ré-initialisé à chaque changement de page.
export default function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    const t = setTimeout(() => {
      const obs = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const par = e.target.parentElement;
            const sibs = par ? Array.from(par.querySelectorAll('.rv:not(.vis)')) : [];
            const idx = sibs.indexOf(e.target);
            setTimeout(() => { e.target.classList.add('vis'); }, Math.max(0, idx * 80));
          }
        });
      }, { threshold: 0.07 });
      document.querySelectorAll('.rv:not(.vis)').forEach((r) => obs.observe(r));
      (window as unknown as { __rvObs?: IntersectionObserver }).__rvObs?.disconnect();
      (window as unknown as { __rvObs?: IntersectionObserver }).__rvObs = obs;
    }, 80);
    return () => clearTimeout(t);
  }, [pathname]);

  return null;
}
