import { SearchX } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface EmptyStateProps {
  title?: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
  icon?: React.ReactNode;
  className?: string;
}

function EmptyState({
  title = 'Aucun résultat',
  description = 'Essayez de modifier vos critères de recherche.',
  actionLabel,
  onAction,
  icon,
  className,
}: EmptyStateProps) {
  return (
    <div className={cn('flex flex-col items-center text-center py-20 px-6', className)}>
      <div className="w-16 h-16 rounded-2xl bg-orange/8 flex items-center justify-center mb-5 text-orange">
        {icon ?? <SearchX className="w-8 h-8" />}
      </div>
      <h3 className="font-display font-bold text-xl text-jet mb-2">{title}</h3>
      <p className="text-sm text-gray-400 max-w-xs leading-relaxed mb-6">{description}</p>
      {actionLabel && onAction && (
        <Button variant="primary" size="md" onClick={onAction}>{actionLabel}</Button>
      )}
    </div>
  );
}

export { EmptyState };
