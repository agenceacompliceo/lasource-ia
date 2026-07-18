'use client';
import { forwardRef } from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const buttonVariants = cva(
  [
    'inline-flex items-center justify-center gap-2 whitespace-nowrap',
    'font-sans font-semibold leading-none select-none cursor-pointer',
    'transition-all duration-[200ms] ease-[cubic-bezier(0.4,0,0.2,1)]',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange focus-visible:ring-offset-2',
    'disabled:pointer-events-none disabled:opacity-50',
    '[&_svg]:shrink-0',
  ],
  {
    variants: {
      variant: {
        primary: [
          'bg-orange text-white rounded-full',
          'hover:bg-orange-dark hover:shadow-orange hover:-translate-y-px active:translate-y-0 active:shadow-none',
        ],
        secondary: [
          'bg-surface text-jet border border-gray-200 rounded-full',
          'hover:border-orange hover:text-orange hover:shadow active:-translate-y-0',
        ],
        ghost: [
          'bg-transparent text-jet rounded-full',
          'hover:bg-gray-100 hover:text-jet',
        ],
        dark: [
          'bg-jet text-white rounded-full',
          'hover:bg-jet-700 hover:shadow-md hover:-translate-y-px active:translate-y-0',
        ],
        outline: [
          'bg-transparent text-orange border border-orange rounded-full',
          'hover:bg-orange hover:text-white',
        ],
        moonstone: [
          'bg-moonstone text-white rounded-full',
          'hover:bg-moonstone-dark hover:shadow-moonstone hover:-translate-y-px',
        ],
        'ghost-light': [
          'bg-white/10 text-white border border-white/20 rounded-full',
          'hover:bg-white/20 hover:-translate-y-px active:translate-y-0',
        ],
        link: [
          'bg-transparent text-orange underline-offset-4 p-0 h-auto',
          'hover:underline',
        ],
      },
      size: {
        xs:  'h-7  px-3  text-xs  [&_svg]:size-3',
        sm:  'h-9  px-4  text-sm  [&_svg]:size-3.5',
        md:  'h-11 px-6  text-base [&_svg]:size-4',
        lg:  'h-14 px-8  text-lg  [&_svg]:size-5',
        xl:  'h-16 px-10 text-xl  [&_svg]:size-5',
        icon:'size-10 rounded-full p-0 [&_svg]:size-5',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size:    'md',
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button';
    return (
      <Comp
        ref={ref}
        className={cn(buttonVariants({ variant, size }), className)}
        {...props}
      />
    );
  }
);
Button.displayName = 'Button';

export { Button, buttonVariants };
