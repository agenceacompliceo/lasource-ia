import { Video } from 'lucide-react';
import { Avatar } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Tag } from '@/components/ui/tag';
import { cn } from '@/lib/utils';
import type { ProfilCard } from '@/data/candidats';

interface TalentCardProps {
  profil: ProfilCard;
  onClick?: () => void;
  className?: string;
}

function TalentCard({ profil, onClick, className }: TalentCardProps) {
  const { nom, role, avatar, statut, badge, video, contrats, tags, dispo, prix } = profil;

  const statutVariant = statut === 'on' ? 'online' : statut === 's' ? 'soon' : statut === 'l' ? 'listening' : undefined;
  const statutLabel   = statut === 'on' ? 'Disponible' : statut === 's' ? 'Bientôt dispo' : statut === 'l' ? 'À l\'écoute' : null;

  return (
    <article
      onClick={onClick}
      className={cn(
        'relative bg-white border border-gray-100 rounded-xl p-5 cursor-pointer overflow-hidden',
        'transition-all duration-[200ms] ease-[cubic-bezier(0.4,0,0.2,1)]',
        'hover:-translate-y-1.5 hover:shadow-lg hover:border-orange/20',
        'before:absolute before:inset-x-0 before:top-0 before:h-[3px]',
        'before:bg-gradient-to-r before:from-orange before:to-moonstone',
        'before:scale-x-0 before:origin-left before:transition-transform before:duration-[350ms]',
        'hover:before:scale-x-100',
        className
      )}
    >
      {/* Shine overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/0 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

      {/* Header */}
      <div className="flex items-start gap-3 mb-3">
        <Avatar src={avatar} alt={nom} size="lg" status={statut ?? undefined} />
        <div className="flex-1 min-w-0">
          <div className="font-semibold text-jet text-sm truncate">{nom}</div>
          <div className="text-xs text-gray-400 mt-0.5 truncate">{role}</div>

          {/* Badge validation */}
          <div className="flex flex-wrap gap-1 mt-1.5">
            {badge === 'cert' && (
              <Badge variant="cert" size="sm">Expert certifié</Badge>
            )}
            {badge === 'eval' && (
              <Badge variant="eval" size="sm">Évalué</Badge>
            )}
            {video && (
              <span className="inline-flex items-center gap-1 text-moonstone-dark bg-moonstone/8 border border-moonstone/20 rounded-full px-2 py-0.5 text-xs font-semibold">
                <Video className="w-3 h-3" /> Vidéo
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Contrats */}
      {contrats && contrats.length > 0 && (
        <div className="flex flex-wrap gap-1 mb-2">
          {contrats.map((c) => (
            <Tag key={c} variant="orange" size="sm">{c}</Tag>
          ))}
        </div>
      )}

      {/* Tags compétences */}
      {tags && tags.length > 0 && (
        <div className="flex flex-wrap gap-1 mb-3">
          {tags.map((t) => (
            <Tag key={t} variant="gray" size="sm">{t}</Tag>
          ))}
        </div>
      )}

      {/* Footer */}
      <div className="flex items-center justify-between pt-2.5 border-t border-orange/8">
        <div className="text-xs text-gray-400">
          Dispo <span className="text-moonstone font-semibold">{dispo}</span>
        </div>
        <div className="font-display font-black text-sm text-jet">{prix}</div>
      </div>

      {/* Statut pill */}
      {statutVariant && statutLabel && (
        <div className="absolute top-3 right-3">
          <Badge variant={statutVariant} size="sm">{statutLabel}</Badge>
        </div>
      )}
    </article>
  );
}

export { TalentCard };
