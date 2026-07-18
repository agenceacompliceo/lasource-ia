'use client';
import { useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';

interface Stat {
  id: string;
  target: number;
  suffix: string;
  label: string;
  accent?: 'orange' | 'moonstone' | 'rose' | 'gold';
}

const STATS: Stat[] = [
  { id: 'sg1', target: 850,  suffix: '+', label: 'Talents évalués et validés', accent: 'orange' },
  { id: 'sg2', target: 320,  suffix: '+', label: 'Entreprises partenaires',    accent: 'moonstone' },
  { id: 'sg3', target: 1247, suffix: '+', label: 'Offres publiées',            accent: 'rose' },
  { id: 'sg4', target: 94,   suffix: '%', label: 'Taux de satisfaction',       accent: 'gold' },
];

const accentBar: Record<string, string> = {
  orange:    'from-orange to-orange-dark',
  moonstone: 'from-moonstone to-moonstone-dark',
  rose:      'from-rose to-orange-dark',
  gold:      'from-orange-dark to-rose',
};

function animCount(el: HTMLElement, target: number, suffix: string, dur: number) {
  let start: number | null = null;
  const step = (ts: number) => {
    if (!start) start = ts;
    const p = Math.min((ts - start) / dur, 1);
    const v = Math.floor(p * target);
    el.textContent = (v >= 1000 ? (v / 1000).toFixed(1) + 'k' : v) + suffix;
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

function StatsGrid({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        STATS.forEach(({ id, target, suffix }) => {
          const node = document.getElementById(id);
          if (node) animCount(node, target, suffix, 2000);
        });
        obs.disconnect();
      });
    }, { threshold: 0.3 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={cn('grid grid-cols-2 md:grid-cols-4 gap-3', className)}
    >
      {STATS.map(({ id, suffix, label, accent = 'orange' }) => (
        <div
          key={id}
          className={cn(
            'relative bg-white border border-gray-100 rounded-xl p-6 text-center overflow-hidden cursor-default',
            'transition-all duration-[350ms] ease-[cubic-bezier(0.4,0,0.2,1)]',
            'hover:-translate-y-1.5 hover:shadow-lg',
            'after:absolute after:bottom-0 after:inset-x-0 after:h-[3px]',
            `after:bg-gradient-to-r after:${accentBar[accent]}`,
            'after:opacity-0 after:transition-opacity after:duration-300',
            'hover:after:opacity-100'
          )}
        >
          <div
            id={id}
            className="font-display font-black text-[48px] leading-none tracking-tight bg-orange-text bg-clip-text text-transparent"
          >
            0{suffix}
          </div>
          <div className="text-xs text-gray-400 mt-2 leading-snug">{label}</div>
        </div>
      ))}
    </div>
  );
}

export { StatsGrid };
