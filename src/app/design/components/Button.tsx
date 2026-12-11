'use client';

import { ButtonHTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/utils';

export type ButtonVariant = 'primary' | 'dark' | 'white';
export type ButtonStyleType = 'filled' | 'outline' | 'text' | 'link';
export type ButtonSize = 'lg' | 'md' | 'sm';
export type ButtonShape = 'pill' | 'rect';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  styleType?: ButtonStyleType;
  size?: ButtonSize;
  shape?: ButtonShape;
}

const sizeClasses: Record<ButtonSize, string> = {
  lg: 'h-14 min-h-14 px-6 text-[15px]',
  md: 'h-12 min-h-12 px-5 text-[15px]',
  sm: 'h-9 min-h-9 px-4 text-sm',
};

const shapeClasses: Record<ButtonShape, string> = {
  pill: 'rounded-full',
  rect: 'rounded-xl',
};

function variantStyleClasses(variant: ButtonVariant, styleType: ButtonStyleType): string {
  if (styleType === 'link') {
    return cn(
      'h-auto min-h-0 bg-transparent px-0 py-0 font-medium underline underline-offset-2',
      variant === 'white' ? 'text-[var(--wh100)]' : 'text-[var(--primary)]',
    );
  }

  if (styleType === 'text') {
    return cn(
      'bg-transparent',
      variant === 'primary' && 'text-[var(--primary)] hover:opacity-90',
      variant === 'dark' && 'text-[var(--wh100)] hover:opacity-90',
      variant === 'white' && 'text-[var(--wh100)] hover:opacity-90',
    );
  }

  if (styleType === 'outline') {
    return cn(
      'border bg-transparent',
      variant === 'primary' &&
        'border-[var(--primary)] text-[var(--primary)] hover:bg-[var(--primary10)]',
      variant === 'dark' && 'border-[var(--wh100)] text-[var(--wh100)] hover:bg-[var(--wh10)]',
      variant === 'white' &&
        'border-[var(--wh100)] text-[var(--wh100)] hover:bg-[var(--wh10)]',
    );
  }

  return cn(
    variant === 'primary' &&
      'border border-transparent bg-[var(--primary)] text-[var(--wh100)] hover:opacity-90 active:opacity-75',
    variant === 'dark' &&
      'border border-transparent bg-[var(--bg1000)] text-[var(--wh100)] hover:opacity-90 active:opacity-75',
    variant === 'white' &&
      'border border-transparent bg-[var(--wh100)] text-[var(--bg1000)] hover:opacity-90 active:opacity-75',
  );
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    variant = 'primary',
    styleType = 'filled',
    size = 'lg',
    shape = 'pill',
    className,
    disabled,
    type = 'button',
    ...props
  },
  ref,
) {
  const isLink = styleType === 'link';

  return (
    <button
      ref={ref}
      type={type}
      disabled={disabled}
      className={cn(
        'inline-flex items-center justify-center font-semibold transition-all',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)]',
        !isLink && sizeClasses[size],
        !isLink && shapeClasses[shape],
        variantStyleClasses(variant, styleType),
        disabled && 'cursor-not-allowed opacity-40',
        className,
      )}
      {...props}
    />
  );
});

export default Button;
