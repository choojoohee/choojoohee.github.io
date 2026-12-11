'use client';

import Input, { type InputProps } from './Input';
import { cn } from '@/lib/utils';
import { useEffect, useId, useRef, useState, type ReactNode } from 'react';

/** 자주 쓰는 메일 도메인 — `EmailDomainSelect` 기본 옵션 */
export const DEFAULT_EMAIL_DOMAIN_OPTIONS = [
  'gmail.com',
  'naver.com',
  'daum.net',
  'hanmail.net',
  'kakao.com',
  'nate.com',
  'outlook.com',
  'yahoo.com',
  'icloud.com',
] as const;

/** 아이디·도메인을 한 줄에 나란히 둘 때 사용하는 행 레이아웃(컴포넌트에서만 정의) */
export function EmailAddressSplitRow({ children }: { children: ReactNode }) {
  return <div className="flex w-full min-w-0 gap-2">{children}</div>;
}

/** 이메일 @ 앞부분 — 기본 `Input`, 행 안에서 동일 너비를 쓰도록 래퍼 레이아웃 포함 */
export function EmailLocalPart({ wrapperClassName, ...props }: InputProps) {
  return (
    <div className="flex min-w-0 flex-1 basis-0 flex-col">
      <Input wrapperClassName={cn('w-full', wrapperClassName)} {...props} />
    </div>
  );
}

export type EmailDomainSelectProps = {
  value: string;
  onChange: (domain: string) => void;
  options?: readonly string[];
  placeholder?: string;
  disabled?: boolean;
  'aria-label'?: string;
  listLabel?: string;
};

/**
 * 이메일 @ 뒤 도메인 — Input과 동일한 셸 스타일 + 목록 드롭다운.
 * 행 안에서 동일 너비를 쓰도록 루트 레이아웃(`flex-1 basis-0 min-w-0`)을 컴포넌트에 포함합니다.
 */
export function EmailDomainSelect({
  value,
  onChange,
  options = DEFAULT_EMAIL_DOMAIN_OPTIONS,
  placeholder = '도메인 (예: naver.com)',
  disabled,
  'aria-label': ariaLabel = '이메일 도메인',
  listLabel = '자주 쓰는 도메인 목록 열기',
}: EmailDomainSelectProps) {
  const uid = useId();
  const inputId = `email-domain-${uid}`;
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', close);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', close);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div ref={wrapRef} className="relative flex min-w-0 flex-1 basis-0 flex-col">
      <div
        className={cn(
          'relative flex w-full min-h-12 items-center rounded-lg border px-3 transition-[color,box-shadow,border-color,background-color]',
          'border-[var(--bg500)] bg-[var(--bg600)]',
          open
            ? 'border-[var(--primary)] ring-1 ring-[var(--primary)]'
            : 'focus-within:border-[var(--primary)] focus-within:ring-1 focus-within:ring-[var(--primary)]',
          disabled && 'pointer-events-none opacity-40',
        )}
      >
        <input
          id={inputId}
          type="text"
          inputMode="text"
          autoComplete="off"
          spellCheck={false}
          disabled={disabled}
          placeholder={placeholder}
          aria-label={ariaLabel}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          data-input-tone="default"
          className="z-[2] min-w-0 flex-1 basis-0 bg-transparent py-2.5 text-[15px] leading-normal text-[var(--wh90)] outline-none placeholder:text-[var(--bg400)]"
        />
        <button
          type="button"
          className="flex shrink-0 items-center justify-center rounded-md p-1 transition-opacity hover:opacity-90"
          style={{ color: 'var(--bg200)' }}
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-label={listLabel}
          disabled={disabled}
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => setOpen((v) => !v)}
        >
          <span
            className={cn(
              'material-symbols-outlined text-[22px] leading-none transition-transform duration-200',
              open && 'rotate-180',
            )}
            style={{
              fontVariationSettings: "'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24",
            }}
            aria-hidden
          >
            expand_more
          </span>
        </button>
      </div>

      {open && (
        <ul
          role="listbox"
          className="scrollbar-custom absolute right-0 top-full z-[200] mt-1 max-h-56 min-w-full overflow-y-auto rounded-lg border py-1 shadow-lg"
          style={{
            background: 'var(--bg700)',
            borderColor: 'var(--bg500)',
            boxShadow: '0 8px 24px rgba(0,0,0,0.35)',
          }}
        >
          {options.map((d) => (
            <li key={d} role="presentation">
              <button
                type="button"
                role="option"
                aria-selected={d === value}
                className={cn(
                  'w-full px-3 py-2.5 text-left text-[15px] font-normal transition-colors',
                  d === value ? 'bg-[var(--primary20)]' : 'hover:bg-[var(--bg600)]',
                )}
                style={{ color: d === value ? 'var(--primary)' : 'var(--wh90)' }}
                onClick={() => {
                  onChange(d);
                  setOpen(false);
                }}
              >
                {d}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
