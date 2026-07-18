import { cn } from '@/lib/utils';

interface TagProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'orange' | 'moonstone' | 'gray' | 'gold';
  size?: 'sm' | 'md';
}

function Tag({ className, variant = 'orange', size = 'sm', ...props }: TagProps) {
  const variantCls = {
    orange:    'bg-orange/8 text-orange',
    moonstone: 'bg-moonstone/10 text-moonstone-dark',
    gray:      'bg-gray-100 text-gray-500',
    gold:      'bg-gold/10 text-gold',
  }[variant];

  const sizeCls = size === 'sm' ? 'px-2 py-0.5 text-xs' : 'px-3 py-1 text-sm';

  return (
    <span
      className={cn('inline-flex items-center rounded-md font-medium', variantCls, sizeCls, className)}
      {...props}
    />
  );
}

export { Tag };
