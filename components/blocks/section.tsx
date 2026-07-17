import { cn } from '@/lib/utils';

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  align?: 'left' | 'center';
  size?: 'sm' | 'md' | 'lg';
}

function Section({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  size = 'md',
  className,
  children,
  ...props
}: SectionProps) {
  const maxWidthMap = { sm: 'max-w-3xl', md: 'max-w-[1100px]', lg: 'max-w-site' };
  const alignCls = align === 'center' ? 'text-center mx-auto' : 'text-left';

  return (
    <section
      className={cn('px-6 mt-24 mx-auto', maxWidthMap[size], className)}
      {...props}
    >
      {(eyebrow || title || subtitle) && (
        <div className={cn('mb-12', alignCls, align === 'center' && 'max-w-2xl mx-auto')}>
          {eyebrow && (
            <div className="inline-flex items-center gap-2 text-orange text-xs font-bold tracking-[0.12em] uppercase mb-3">
              <span className="w-5 h-0.5 bg-orange rounded-full shrink-0" />
              {eyebrow}
            </div>
          )}
          {title && (
            <h2 className="font-display font-black text-3xl md:text-4xl text-jet leading-tight tracking-tight">
              {title}
            </h2>
          )}
          {subtitle && (
            <p className="mt-3 text-base text-gray-500 leading-relaxed">
              {subtitle}
            </p>
          )}
        </div>
      )}
      {children}
    </section>
  );
}

export { Section };
