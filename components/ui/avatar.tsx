import { cn } from '@/lib/utils';

interface AvatarProps {
  src?: string;
  alt?: string;
  initials?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  status?: 'on' | 's' | 'l' | null;
  className?: string;
  radius?: 'full' | 'lg';
}

const sizeMap = {
  sm: 'w-8  h-8  text-xs',
  md: 'w-10 h-10 text-sm',
  lg: 'w-14 h-14 text-base',
  xl: 'w-20 h-20 text-xl',
};

const dotSizeMap = {
  sm: 'w-2.5 h-2.5 border',
  md: 'w-3   h-3   border-2',
  lg: 'w-3.5 h-3.5 border-2',
  xl: 'w-4   h-4   border-2',
};

const statusColor = {
  on: 'bg-moonstone',
  s:  'bg-gold',
  l:  'bg-gray-300',
};

function Avatar({ src, alt = '', initials, size = 'md', status, className, radius = 'lg' }: AvatarProps) {
  const radiusCls = radius === 'full' ? 'rounded-full' : 'rounded-lg';

  return (
    <div className="relative inline-flex shrink-0">
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={alt}
          className={cn(sizeMap[size], radiusCls, 'object-cover border-2 border-gray-100', className)}
        />
      ) : (
        <div
          className={cn(
            sizeMap[size], radiusCls,
            'bg-orange/10 text-orange font-semibold flex items-center justify-center border-2 border-gray-100',
            className
          )}
        >
          {initials}
        </div>
      )}
      {status && (
        <span
          className={cn(
            'absolute -bottom-0.5 -right-0.5 rounded-full border-white',
            dotSizeMap[size],
            statusColor[status]
          )}
        />
      )}
    </div>
  );
}

export { Avatar };
