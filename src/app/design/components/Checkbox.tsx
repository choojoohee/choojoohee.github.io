'use client';

import { Check, Minus } from 'lucide-react';
import { useId } from 'react';

// ─── Types ────────────────────────────────────────────────────────────────────
export type CheckboxSize = 'sm' | 'md' | 'lg';

export interface CheckboxProps {
  checked?: boolean;
  indeterminate?: boolean;
  onChange?: (checked: boolean) => void;
  label?: string;
  description?: string;
  disabled?: boolean;
  size?: CheckboxSize;
  id?: string;
  className?: string;
}

// ─── Size tokens ──────────────────────────────────────────────────────────────
const SIZE: Record<CheckboxSize, { box: number; icon: number; radius: number; labelFs: number; descFs: number }> = {
  sm: { box: 16, icon: 10, radius: 3, labelFs: 13, descFs: 11 },
  md: { box: 20, icon: 13, radius: 4, labelFs: 14, descFs: 12 },
  lg: { box: 24, icon: 16, radius: 5, labelFs: 15, descFs: 13 },
};

// ─── Component ────────────────────────────────────────────────────────────────
export function Checkbox({
  checked = false,
  indeterminate = false,
  onChange,
  label,
  description,
  disabled = false,
  size = 'md',
  id: idProp,
  className = '',
}: CheckboxProps) {
  const autoId = useId();
  const id = idProp ?? autoId;
  const { box, icon, radius, labelFs, descFs } = SIZE[size];

  const showMark = checked || indeterminate;

  return (
    <label
      htmlFor={id}
      className={`flex items-start gap-[10px] ${disabled ? 'cursor-not-allowed' : 'cursor-pointer'} ${className}`}
      style={{ opacity: disabled ? 0.5 : 1 }}
    >
      {/* Box */}
      <div className="relative shrink-0" style={{ width: box, height: box, marginTop: 1 }}>
        <input
          id={id}
          type="checkbox"
          checked={checked}
          disabled={disabled}
          onChange={(e) => onChange?.(e.target.checked)}
          className="sr-only"
        />
        <div
          className="flex items-center justify-center transition-all duration-150"
          style={{
            width: box,
            height: box,
            borderRadius: radius,
            border: `1.5px solid ${showMark ? 'var(--primary)' : 'rgba(255,255,255,0.3)'}`,
            background: showMark ? 'var(--primary)' : 'transparent',
          }}
        >
          {checked && !indeterminate && <Check size={icon} strokeWidth={2.8} color="white" />}
          {indeterminate && <Minus size={icon} strokeWidth={2.8} color="white" />}
        </div>
      </div>

      {/* Label area */}
      {(label || description) && (
        <div className="flex-1 min-w-0">
          {label && (
            <p style={{ fontSize: labelFs, color: 'var(--wh90)', fontWeight: 500, lineHeight: 1.4 }}>
              {label}
            </p>
          )}
          {description && (
            <p style={{ fontSize: descFs, color: 'var(--wh50)', marginTop: 2, lineHeight: 1.4 }}>
              {description}
            </p>
          )}
        </div>
      )}
    </label>
  );
}
