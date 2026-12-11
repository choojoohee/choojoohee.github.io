'use client';

import { useState, createContext, useContext, Children, isValidElement, type ReactNode } from 'react';

// ─── Size config ──────────────────────────────────────────────────────────────
export const AVATAR_SIZES = {
  sm:      { box: 28, text: 11, badge: 7,  badgeOff: 0 },
  default: { box: 36, text: 13, badge: 10, badgeOff: 0 },
  lg:      { box: 48, text: 16, badge: 12, badgeOff: 1 },
} as const;

export type AvatarSize = keyof typeof AVATAR_SIZES;

// ─── Contexts ─────────────────────────────────────────────────────────────────
interface AvatarCtxType {
  size: AvatarSize;
  imgState: 'idle' | 'loaded' | 'error';
  setImgState: (s: 'idle' | 'loaded' | 'error') => void;
}
const AvatarCtx = createContext<AvatarCtxType>({
  size: 'default',
  imgState: 'idle',
  setImgState: () => {},
});

const GroupCtx = createContext(false);

// ─── Avatar ──────────────────────────────────────────────────────────────────
export interface AvatarProps {
  size?: AvatarSize;
  /** 원형 배경색 (CSS 변수 · hex · 모든 color 값) */
  color?: string;
  className?: string;
  style?: React.CSSProperties;
  children?: ReactNode;
}

export function Avatar({ size = 'default', color, className, style, children }: AvatarProps) {
  const [imgState, setImgState] = useState<'idle' | 'loaded' | 'error'>('idle');
  const inGroup = useContext(GroupCtx);
  const { box } = AVATAR_SIZES[size];

  // Badge는 overflow-hidden 바깥(outer)에 배치, 나머지는 inner clip 내부
  const inner: ReactNode[] = [];
  const outer: ReactNode[] = [];
  Children.forEach(children, (child) => {
    if (isValidElement(child) && child.type === AvatarBadge) outer.push(child);
    else inner.push(child);
  });

  return (
    <AvatarCtx.Provider value={{ size, imgState, setImgState }}>
      <span
        className={`relative inline-flex shrink-0 select-none ${className ?? ''}`}
        style={{
          width: box,
          height: box,
          // CSS 변수로 inner span에 background 전달
          '--avatar-color': color ?? 'var(--bg600)',
          ...(style || {}),
        } as React.CSSProperties}
      >
        {/* 원형 clip 컨테이너 — image + fallback */}
        <span
          className="absolute inset-0 flex items-center justify-center overflow-hidden rounded-full"
          style={{
            background: 'var(--avatar-color)',
            boxShadow: inGroup ? '0 0 0 2px var(--bg)' : undefined,
          }}
        >
          {inner}
        </span>
        {/* badge — overflow-hidden 밖에서 absolute 배치 */}
        {outer}
      </span>
    </AvatarCtx.Provider>
  );
}

// ─── AvatarImage ─────────────────────────────────────────────────────────────
export interface AvatarImageProps {
  src?: string;
  alt?: string;
  className?: string;
}

export function AvatarImage({ src, alt = '', className }: AvatarImageProps) {
  const { imgState, setImgState } = useContext(AvatarCtx);
  if (!src) return null;
  return (
    <img
      src={src}
      alt={alt}
      className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-150 ${className ?? ''}`}
      style={{ opacity: imgState === 'error' ? 0 : 1 }}
      onLoad={() => setImgState('loaded')}
      onError={() => setImgState('error')}
    />
  );
}

// ─── AvatarFallback ───────────────────────────────────────────────────────────
export interface AvatarFallbackProps {
  children?: ReactNode;
  className?: string;
}

export function AvatarFallback({ children, className }: AvatarFallbackProps) {
  const { size, imgState } = useContext(AvatarCtx);
  if (imgState === 'loaded') return null;
  const { text } = AVATAR_SIZES[size];
  return (
    <span
      className={`flex h-full w-full items-center justify-center font-semibold uppercase ${className ?? ''}`}
      style={{ fontSize: text, color: 'var(--wh90)' }}
    >
      {children}
    </span>
  );
}

// ─── AvatarBadge ─────────────────────────────────────────────────────────────
export interface AvatarBadgeProps {
  children?: ReactNode;
  className?: string;
}

export function AvatarBadge({ children, className }: AvatarBadgeProps) {
  const { size } = useContext(AvatarCtx);
  const { badge, badgeOff } = AVATAR_SIZES[size];
  return (
    <span
      className={`absolute flex items-center justify-center overflow-hidden rounded-full border-2 ${className ?? ''}`}
      style={{
        width: badge,
        height: badge,
        bottom: badgeOff,
        right: badgeOff,
        borderColor: 'var(--bg)',
        background: 'var(--success)',
      }}
    >
      {children}
    </span>
  );
}

// ─── AvatarGroup ─────────────────────────────────────────────────────────────
export interface AvatarGroupProps {
  children?: ReactNode;
  className?: string;
}

export function AvatarGroup({ children, className }: AvatarGroupProps) {
  return (
    <GroupCtx.Provider value={true}>
      <div className={`flex items-center [&>*+*]:-ml-[10px] ${className ?? ''}`}>
        {children}
      </div>
    </GroupCtx.Provider>
  );
}

// ─── AvatarGroupCount ────────────────────────────────────────────────────────
export interface AvatarGroupCountProps {
  count?: number;
  children?: ReactNode;
  className?: string;
}

export function AvatarGroupCount({ count, children, className }: AvatarGroupCountProps) {
  return (
    <span
      className={`relative inline-flex shrink-0 select-none items-center justify-center rounded-full -ml-[10px] ${className ?? ''}`}
      style={{
        width: 36,
        height: 36,
        background: 'var(--bg500)',
        boxShadow: '0 0 0 2px var(--bg)',
      }}
    >
      {children ?? (
        <span className="text-[12px] font-semibold" style={{ color: 'var(--wh60)' }}>
          +{count}
        </span>
      )}
    </span>
  );
}
