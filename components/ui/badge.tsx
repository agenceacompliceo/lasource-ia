import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const badgeVariants = cva(
  'inline-flex items-center gap-1 font-sans font-semibold whitespace-nowrap rounded-full',
  {
    variants: {
      variant: {
        orange:    'bg-orange/10 text-orange border border-orange/20',
        moonstone: 'bg-moonstone/10 text-moonstone-dark border border-moonstone/20',
        gold:      'bg-gold/10 text-gold border border-gold/20',
        rose:      'bg-rose/10 text-rose border border-rose/20',
        jet:       'bg-jet text-white border border-jet',
        gray:      'bg-gray-100 text-gray-600 border border-gray-200',
        // Statut talent
        online:    'bg-emerald-50 text-emerald-700 border border-emerald-200',
        soon:      'bg-gold/10 text-gold border border-gold/20',
        listening: 'bg-moonstone/10 text-moonstone-dark border border-moonstone/20',
        // Validation badges
        cert:      'bg-orange/10 text-orange border border-orange/20',
        eval:      'bg-moonstone/10 text-moonstone-dark border border-moonstone/20',
      },
      size: {
        sm:  'px-2 py-0.5 text-xs [&_svg]:size-2.5',
        md:  'px-3 py-1   text-xs [&_svg]:size-3',
        lg:  'px-4 py-1.5 text-sm [&_svg]:size-3.5',
      },
    },
    defaultVariants: {
      variant: 'gray',
      size:    'md',
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, size, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant, size }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
