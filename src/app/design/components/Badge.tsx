'use client';

// ─── Types ────────────────────────────────────────────────────────────────────
export type BadgeVariant = 'error' | 'success' | 'neutral';
export type BadgeSize = 'default' | 'lg';

export interface BadgeProps {
  /** 표시할 숫자 (undefined면 아무것도 렌더하지 않음) */
  count?: number;
  /** 숫자 대신 점으로만 표시 */
  dot?: boolean;
  variant?: BadgeVariant;
  size?: BadgeSize;
  /** count가 max를 초과하면 "max+"로 표시 */
  max?: number;
  className?: string;
}

// ─── Style tokens ─────────────────────────────────────────────────────────────
const VARIANTS: Record<BadgeVariant, { bg: string; color: string }> = {
  error:   { bg: '#FF3B30',              color: '#ffffff' },
  success: { bg: '#22C55E',              color: '#ffffff' },
  neutral: { bg: 'rgba(255,255,255,0.9)', color: '#111111' },
};

const SIZES: Record<BadgeSize, { h: number; minW: number; fs: number; px: number; dot: number }> = {
  default: { h: 24, minW: 24, fs: 12, px: 6,  dot: 9  },
  lg:      { h: 40, minW: 40, fs: 20, px: 14, dot: 14 },
};

// ─── Component ────────────────────────────────────────────────────────────────
export function Badge({
  count,
  dot = false,
  variant = 'error',
  size = 'default',
  max,
  className = '',
}: BadgeProps) {
  const { bg, color } = VARIANTS[variant];
  const { h, minW, fs, px, dot: dotSize } = SIZES[size];

  // dot mode
  if (dot) {
    return (
      <span
        className={`inline-flex shrink-0 rounded-full ${className}`}
        style={{ width: dotSize, height: dotSize, background: bg }}
      />
    );
  }

  if (count === undefined) return null;

  const text = max !== undefined && count > max ? `${max}+` : String(count);
  const isMultiChar = text.length > 1;

  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-full font-bold leading-none select-none ${className}`}
      style={{
        height: h,
        minWidth: minW,
        paddingLeft:  isMultiChar ? px : 0,
        paddingRight: isMultiChar ? px : 0,
        background: bg,
        color,
        fontSize: fs,
      }}
    >
      {text}
    </span>
  );
}
