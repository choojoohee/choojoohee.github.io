/**
 * Button Component - 버튼
 */

'use client';

import { cn } from '@/lib/utils';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'outline' | 'ghost' | 'add' | 'destructive' | 'secondary';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

export function Button({
  variant = 'default',
  size = 'md',
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        'inline-flex items-center justify-center rounded-md font-semibold transition-colors',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500',
        'disabled:pointer-events-none disabled:opacity-50',
        {
          'bg-[var(--primary)] text-white hover:bg-[var(--primary600)]': variant === 'default',
          'border border-white/20 bg-white/5 text-white hover:bg-white/10': variant === 'outline',
          'text-white hover:bg-white/10': variant === 'ghost',
          'border border-white/80 bg-transparent text-white/70 hover:bg-white/5 text-[70px] leading-[64px]': variant === 'add',
          'bg-red-600 text-white hover:bg-red-700': variant === 'destructive',
          'bg-[var(--bg300)] text-white hover:bg-[var(--bg200)]': variant === 'secondary',
        },
        {
          'h-8 px-3 text-sm': size === 'sm',
          'h-10 px-4 text-base': size === 'md',
          'h-12 px-6 text-lg': size === 'lg',
        },
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}

