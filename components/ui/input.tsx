'use client';
import { forwardRef } from 'react';
import { cn } from '@/lib/utils';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  hint?: string;
  error?: string;
  leading?: React.ReactNode;
  trailing?: React.ReactNode;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, hint, error, leading, trailing, id, ...props }, ref) => {
    const inputId = id ?? label?.toLowerCase().replace(/\s+/g, '-');

    return (
      <div className="flex flex-col gap-1.5 w-full">
        {label && (
          <label
            htmlFor={inputId}
            className="text-sm font-semibold text-jet"
          >
            {label}
          </label>
        )}
        <div className="relative flex items-center">
          {leading && (
            <span className="absolute left-3.5 flex items-center text-gray-400 [&_svg]:size-4 pointer-events-none">
              {leading}
            </span>
          )}
          <input
            id={inputId}
            ref={ref}
            className={cn(
              'w-full h-11 rounded-lg border bg-white px-4 text-base text-jet placeholder:text-gray-400',
              'transition-all duration-[120ms] ease-[cubic-bezier(0.4,0,0.2,1)]',
              'outline-none focus:border-orange focus:ring-2 focus:ring-orange/20',
              'disabled:bg-gray-50 disabled:text-gray-400 disabled:cursor-not-allowed',
              error ? 'border-rose focus:border-rose focus:ring-rose/20' : 'border-gray-200 hover:border-gray-300',
              leading  && 'pl-10',
              trailing && 'pr-10',
              className
            )}
            {...props}
          />
          {trailing && (
            <span className="absolute right-3.5 flex items-center text-gray-400 [&_svg]:size-4">
              {trailing}
            </span>
          )}
        </div>
        {error && <p className="text-xs text-rose">{error}</p>}
        {hint && !error && <p className="text-xs text-gray-400">{hint}</p>}
      </div>
    );
  }
);
Input.displayName = 'Input';

export { Input };
