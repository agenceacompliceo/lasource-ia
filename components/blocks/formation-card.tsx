import { Clock, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface FormationCardProps {
  tag: string;
  title: string;
  description: string;
  features: string[];
  duration: string;
  price: string;
  cpf?: boolean;
  gradient: 'orange' | 'teal' | 'gold';
  onCta?: () => void;
  className?: string;
}

const gradientMap = {
  orange: 'bg-formation-a',
  teal:   'bg-formation-b',
  gold:   'bg-formation-c',
};

function FormationCard({
  tag, title, description, features, duration, price, cpf, gradient, onCta, className,
}: FormationCardProps) {
  return (
    <article
      className={cn(
        'bg-white border border-gray-100 rounded-2xl overflow-hidden',
        'transition-all duration-[200ms] ease-[cubic-bezier(0.4,0,0.2,1)]',
        'hover:-translate-y-1.5 hover:shadow-lg',
        className
      )}
    >
      {/* Gradient header */}
      <div className={cn('h-[150px] flex items-end p-4 relative', gradientMap[gradient])}>
        <div className="absolute top-3.5 right-3.5">
          <span className="inline-flex items-center gap-1 text-white/90 bg-white/15 border border-white/20 rounded-full px-2.5 py-0.5 text-xs font-semibold">
            <Clock className="w-3 h-3" /> {duration}
          </span>
        </div>
        <span className="inline-block px-3 py-1.5 bg-white/10 border border-white/20 rounded-lg text-xs font-bold text-white font-display">
          {tag}
        </span>
      </div>

      {/* Body */}
      <div className="p-5">
        <h3 className="font-display font-extrabold text-lg text-jet mb-1.5 tracking-tight">{title}</h3>
        <p className="text-sm text-gray-400 leading-relaxed mb-3">{description}</p>

        <ul className="flex flex-col gap-1.5 mb-4">
          {features.map((f) => (
            <li key={f} className="flex items-center gap-2 text-sm text-gray-500">
              <CheckCircle className="w-3.5 h-3.5 text-moonstone shrink-0" />
              {f}
            </li>
          ))}
        </ul>

        {/* Footer */}
        <div className="pt-3 border-t border-gray-100">
          <div className="flex items-center justify-between mb-3">
            <span className="font-display font-black text-xl text-jet tracking-tight">{price}</span>
            {cpf && (
              <span className="text-xs font-semibold text-moonstone-dark bg-moonstone/8 border border-moonstone/20 rounded-full px-2.5 py-1">
                CPF éligible
              </span>
            )}
          </div>
          <Button variant="primary" size="sm" className="w-full" onClick={onCta}>
            Démarrer la formation
          </Button>
        </div>
      </div>
    </article>
  );
}

export { FormationCard };
