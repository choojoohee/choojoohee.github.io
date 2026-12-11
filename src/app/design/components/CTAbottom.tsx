'use client';

import Button from './Button';
import { cn } from '@/lib/utils';
import * as React from 'react';

/**
 * Figma Bottom CTA 콘텐츠 변형
 *
 * | Figma 레이어 | type 값 |
 * |-------------|---------|
 * | disable | `disable` |
 * | enabled | `enabled` |
 * | enabled+Skip | `enabledSkip` |
 * | SeconFill+primary | `seconFillPrimary` |
 * | SeconLine+primary | `seconLinePrimary` |
 * | Primary / Secondary CTA | `primarySecondary` |
 */
export type BottomCTAContentType =
  | 'disable'
  | 'enabled'
  | 'enabledSkip'
  | 'seconFillPrimary'
  | 'seconLinePrimary'
  | 'primarySecondary';

/** 바 고정 방식 (Figma 프레임 배치와 별도) */
export type BottomCTAPlacement = 'fixed' | 'inline';

const innerBase =
  'flex w-full flex-col gap-2 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom,0px))]';

const primaryBtnClass = 'w-full !rounded-lg';
const rowBtnClass = 'min-w-0 flex-1 !rounded-lg';

export interface BottomCTAActionLabels {
  primaryLabel?: string;
  secondaryLabel?: string;
  skipLabel?: string;
}

export interface BottomCTAProps extends React.ComponentProps<'div'> {
  /** 뷰포트 하단 고정 | 가이드·카드 내 인라인 */
  placement?: BottomCTAPlacement;
  /** @deprecated `placement` 사용 */
  variant?: BottomCTAPlacement;
  /** Figma 타입 — `children`이 없을 때 프리셋 UI 렌더 */
  type?: BottomCTAContentType;
  primaryLabel?: string;
  secondaryLabel?: string;
  skipLabel?: string;
  onPrimaryClick?: React.MouseEventHandler<HTMLButtonElement>;
  onSecondaryClick?: React.MouseEventHandler<HTMLButtonElement>;
  onSkipClick?: React.MouseEventHandler<HTMLButtonElement>;
  children?: React.ReactNode;
  /** fixed 배치 시 콘텐츠 열 최대 너비 (px 또는 CSS length) */
  contentMaxWidth?: number | string;
}

function resolvePlacement(placement?: BottomCTAPlacement, variant?: BottomCTAPlacement): BottomCTAPlacement {
  return placement ?? variant ?? 'inline';
}

/** 2차 버튼 — SeconFill (연한 배경 + 보라 텍스트) */
function SecondaryFillButton(props: React.ComponentProps<typeof Button>) {
  return (
    <Button
      variant="primary"
      styleType="filled"
      shape="rect"
      size="lg"
      className={cn(
        primaryBtnClass,
        '!border-transparent !bg-[var(--bg600)] !text-[var(--primary)] hover:!opacity-90 active:!opacity-75',
        props.className,
      )}
      {...props}
    />
  );
}

export interface BottomCTAActionsProps {
  type: BottomCTAContentType;
  primaryLabel?: string;
  secondaryLabel?: string;
  skipLabel?: string;
  className?: string;
  onPrimaryClick?: React.MouseEventHandler<HTMLButtonElement>;
  onSecondaryClick?: React.MouseEventHandler<HTMLButtonElement>;
  onSkipClick?: React.MouseEventHandler<HTMLButtonElement>;
}

/** Figma 타입별 버튼·건너뛰기 조합 (Inner 안에서 사용) */
export function BottomCTAActions({
  type,
  primaryLabel = '다음',
  secondaryLabel = '서비스 바로가기',
  skipLabel = '건너뛰기',
  className,
  onPrimaryClick,
  onSecondaryClick,
  onSkipClick,
}: BottomCTAActionsProps) {
  const primaryEnabled = (
    <Button
      type="button"
      variant="primary"
      styleType="filled"
      shape="rect"
      size="lg"
      className={type === 'primarySecondary' ? rowBtnClass : primaryBtnClass}
      onClick={onPrimaryClick}
    >
      {primaryLabel}
    </Button>
  );

  const primaryDisabled = (
    <Button
      type="button"
      variant="dark"
      styleType="filled"
      shape="rect"
      size="lg"
      className={cn(
        primaryBtnClass,
        '!cursor-not-allowed !opacity-100 !bg-[var(--bg400)] !text-[var(--wh20)]',
      )}
      disabled
    >
      {primaryLabel}
    </Button>
  );

  switch (type) {
    case 'disable':
      return <div className={cn('flex w-full flex-col', className)}>{primaryDisabled}</div>;

    case 'enabled':
      return <div className={cn('flex w-full flex-col', className)}>{primaryEnabled}</div>;

    case 'enabledSkip':
      return (
        <div className={cn('flex w-full flex-col gap-1', className)}>
          {primaryEnabled}
          <button
            type="button"
            className="w-full py-2 text-center text-sm font-medium transition-opacity hover:opacity-80"
            style={{ color: 'var(--bg300)' }}
            onClick={onSkipClick}
          >
            {skipLabel}
          </button>
        </div>
      );

    case 'seconFillPrimary':
      return (
        <div className={cn('flex w-full flex-col gap-2', className)}>
          <Button
            type="button"
            variant="primary"
            styleType="filled"
            shape="rect"
            size="lg"
            className={primaryBtnClass}
            onClick={onPrimaryClick}
          >
            {primaryLabel}
          </Button>
          <SecondaryFillButton type="button" onClick={onSecondaryClick}>
            {secondaryLabel}
          </SecondaryFillButton>
        </div>
      );

    case 'seconLinePrimary':
      return (
        <div className={cn('flex w-full flex-col gap-2', className)}>
          <Button
            type="button"
            variant="primary"
            styleType="filled"
            shape="rect"
            size="lg"
            className={primaryBtnClass}
            onClick={onPrimaryClick}
          >
            {primaryLabel}
          </Button>
          <Button
            type="button"
            variant="primary"
            styleType="outline"
            shape="rect"
            size="lg"
            className={primaryBtnClass}
            onClick={onSecondaryClick}
          >
            {secondaryLabel}
          </Button>
        </div>
      );

    case 'primarySecondary':
      return (
        <div className={cn('flex w-full flex-row items-stretch gap-2', className)}>
          <Button
            type="button"
            variant="dark"
            styleType="filled"
            shape="rect"
            size="lg"
            className={rowBtnClass}
            onClick={onSecondaryClick}
          >
            {secondaryLabel}
          </Button>
          <Button
            type="button"
            variant="primary"
            styleType="filled"
            shape="rect"
            size="lg"
            className={rowBtnClass}
            onClick={onPrimaryClick}
          >
            {primaryLabel}
          </Button>
        </div>
      );

    default: {
      const _exhaustive: never = type;
      return _exhaustive;
    }
  }
}

const BottomCTA = React.forwardRef<HTMLDivElement, BottomCTAProps>(
  (
    {
      className,
      placement,
      variant,
      type,
      primaryLabel,
      secondaryLabel,
      skipLabel,
      onPrimaryClick,
      onSecondaryClick,
      onSkipClick,
      children,
      style,
      contentMaxWidth,
      ...props
    },
    ref,
  ) => {
    const resolvedPlacement = resolvePlacement(placement, variant);
    const preset =
      type != null ? (
        <BottomCTAInner>
          <BottomCTAActions
            type={type}
            primaryLabel={primaryLabel}
            secondaryLabel={secondaryLabel}
            skipLabel={skipLabel}
            onPrimaryClick={onPrimaryClick}
            onSecondaryClick={onSecondaryClick}
            onSkipClick={onSkipClick}
          />
        </BottomCTAInner>
      ) : null;

    const content = children ?? preset;

    return (
      <div
        ref={ref}
        role="region"
        aria-label="하단 액션 영역"
        data-slot="bottom-cta"
        data-cta-type={type}
        className={cn(
          'shrink-0',
          resolvedPlacement === 'fixed' &&
            'pointer-events-none fixed inset-x-0 bottom-0 z-40 flex justify-center px-5',
          resolvedPlacement === 'inline' && 'relative w-full shrink-0',
          className,
        )}
        style={style}
        {...props}
      >
        <div
          className={cn('pointer-events-auto w-full', resolvedPlacement === 'fixed' && 'pb-0')}
          style={
            resolvedPlacement === 'fixed' && contentMaxWidth != null
              ? { maxWidth: typeof contentMaxWidth === 'number' ? `${contentMaxWidth}px` : contentMaxWidth }
              : undefined
          }
        >
          {content}
        </div>
      </div>
    );
  },
);
BottomCTA.displayName = 'BottomCTA';

export interface BottomCTAInnerProps extends React.ComponentProps<'div'> {
  /** 가로 배치 시 자식 button에 flex-1 (커스텀 children용) */
  fill?: boolean;
}

const BottomCTAInner = React.forwardRef<HTMLDivElement, BottomCTAInnerProps>(
  ({ className, fill, children, ...props }, ref) => (
    <div
      ref={ref}
      data-slot="bottom-cta-inner"
      className={cn(
        innerBase,
        fill && 'flex-row items-stretch [&_button]:min-w-0 [&_button]:flex-1',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  ),
);
BottomCTAInner.displayName = 'BottomCTAInner';

export { BottomCTA, BottomCTAInner };
