'use client';
import { MapPin, ShieldCheck, Video, Star } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { TalentRowData } from '@/data/candidats';
import { Button } from '@/components/ui/button';

interface TalentRowProps {
  t: TalentRowData;
  onClick?: () => void;
  className?: string;
}

export function TalentRow({ t, onClick, className }: TalentRowProps) {
  return (
    <div
      className={cn(
        'relative bg-white rounded-2xl border border-gray-100 shadow-sm p-5 flex gap-4 transition-shadow hover:shadow-md',
        className,
      )}
    >
      {t.featured && (
        <div className="absolute top-4 right-4 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-orange/10 text-orange text-[10px] font-bold tracking-wide">
          <Star className="w-3 h-3" />
          Mis en avant
        </div>
      )}

      {/* Avatar */}
      <div className="relative shrink-0">
        <img
          src={t.avatar}
          alt={t.nom}
          className="w-14 h-14 rounded-xl object-cover bg-gray-100"
        />
        <span
          className={cn(
            'absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full border-2 border-white',
            t.online ? 'bg-emerald-400' : 'bg-gray-300',
          )}
        />
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-start gap-2 flex-wrap">
          <span className="font-display font-black text-jet text-base leading-none">{t.nom}</span>
          {t.badge === 'cert' && (
            <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-orange/10 text-orange text-[10px] font-bold">
              <ShieldCheck className="w-3 h-3" />
              Certifié
            </span>
          )}
          {t.video && (
            <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-moonstone/10 text-moonstone text-[10px] font-bold">
              <Video className="w-3 h-3" />
              Vidéo
            </span>
          )}
        </div>

        <p className="text-sm text-gray-500 mt-0.5 mb-2">{t.role}</p>

        <div className="flex items-center gap-1 text-xs text-gray-400 mb-3">
          <MapPin className="w-3.5 h-3.5 text-orange shrink-0" />
          <span>
            {t.loc}
            {t.locSuffix && <span className="text-gray-400">{t.locSuffix}</span>}
            {t.loc2Prefix && t.loc2 && (
              <span className="text-gray-400">{t.loc2Prefix}<span className="text-gray-500">{t.loc2}</span></span>
            )}
          </span>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {t.tags.map((tag) => (
            <span key={tag} className="px-2 py-0.5 rounded-full bg-gray-100 text-gray-500 text-[11px] font-medium">
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Right col */}
      <div className="shrink-0 flex flex-col items-end justify-between gap-3 min-w-[110px]">
        <div className="text-right">
          <div className="font-display font-black text-jet text-base leading-tight">{t.prix}</div>
          <div className="text-[11px] text-gray-400 mt-0.5">{t.dispo}</div>
        </div>
        <Button variant="primary" size="sm" onClick={onClick}>
          Voir le profil
        </Button>
      </div>
    </div>
  );
}
