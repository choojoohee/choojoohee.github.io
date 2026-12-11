'use client';

import { cn } from '@/lib/utils';
import { Fragment } from 'react';

/**
 * Stepper — Figma Stepper-UI (node 337:9948)
 *
 * 라벨은 컴포넌트에 내장하지 않습니다. 각 페이지에서 `labels` 또는
 * `defineStepperLabels`로 정의해 전달하세요. 활성 단계에만 표시됩니다.
 */

export type StepperType = 3 | 4 | 5;

/** type별 라벨 튜플 — 페이지 상수 정의 시 length 검증용 */
export type StepperLabelsTuple = {
  3: readonly [string, string, string];
  4: readonly [string, string, string, string];
  5: readonly [string, string, string, string, string];
};

export type StepperProps = {
  type: StepperType;
  currentStep: number;
  /**
   * 단계별 라벨 (length === type).
   * 생략하면 라벨·하단 점을 표시하지 않습니다.
   */
  labels?: readonly string[];
  className?: string;
};

type StepState = 'done' | 'act' | 'disabled';
type LineState = 'line-done' | 'line-disabled';

const STEPPER_WIDTH: Record<StepperType, number> = {
  3: 138,
  4: 194,
  5: 251,
};

/** 페이지에서 단계 라벨 배열 정의 (type과 length 일치) */
export function defineStepperLabels<T extends StepperType>(
  type: T,
  labels: StepperLabelsTuple[T],
): StepperLabelsTuple[T] {
  if (labels.length !== type && process.env.NODE_ENV === 'development') {
    console.warn(`[Stepper] labels length (${labels.length}) must equal type (${type}).`);
  }
  return labels;
}

function clampStep(current: number, total: number): number {
  return Math.min(Math.max(1, Math.round(current)), total);
}

function resolveActiveLabel(
  labels: readonly string[] | undefined,
  type: number,
  current: number,
): string | undefined {
  if (!labels?.length) return undefined;
  if (labels.length !== type && process.env.NODE_ENV === 'development') {
    console.warn(`[Stepper] labels length (${labels.length}) must equal type (${type}).`);
  }
  return labels[current - 1];
}

function stepState(step: number, current: number): StepState {
  if (step < current) return 'done';
  if (step === current) return 'act';
  return 'disabled';
}

function lineState(step: number, current: number): LineState {
  return step < current ? 'line-done' : 'line-disabled';
}

function StepCircle({ state, number }: { state: StepState; number: number }) {
  const filled = state === 'done' || state === 'act';

  return (
    <div
      className={cn(
        'flex h-6 w-6 shrink-0 items-center justify-center rounded-full transition-colors',
        filled && 'bg-[var(--primary)]',
        state === 'disabled' && 'border border-[var(--wh30)] bg-transparent',
      )}
      aria-hidden
    >
      <span
        className="text-[11px] font-semibold leading-none"
        style={{ color: 'var(--wh100)' }}
      >
        {number}
      </span>
    </div>
  );
}

function StepLine({ state }: { state: LineState }) {
  const dotColor = state === 'line-done' ? 'var(--primary)' : 'var(--wh30)';

  return (
    <div className="flex h-6 min-w-0 flex-1 items-center px-0.5">
      <div className="flex w-full items-center justify-between">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="h-[3px] w-[3px] shrink-0 rounded-full"
            style={{ backgroundColor: dotColor }}
          />
        ))}
      </div>
    </div>
  );
}

function StepLabel({ state, label }: { state: StepState; label?: string }) {
  const showLabel = state === 'act' && Boolean(label);

  if (!showLabel) {
    return <span className="mt-1.5 block h-[14px]" aria-hidden />;
  }

  return (
    <span
      className="mt-1.5 block max-w-[60px] whitespace-nowrap text-center text-[10px] font-semibold leading-[14px]"
      style={{ color: 'var(--primary)' }}
    >
      {label}
    </span>
  );
}

export function Stepper({ type, currentStep, labels, className }: StepperProps) {
  const total = type;
  const current = clampStep(currentStep, total);
  const steps = Array.from({ length: total }, (_, i) => i + 1);
  const activeLabel = resolveActiveLabel(labels, total, current);

  return (
    <div
      className={cn('flex items-start font-sans', className)}
      role="group"
      aria-label={
        activeLabel
          ? `단계 ${current} / ${total}, ${activeLabel}`
          : `단계 ${current} / ${total}`
      }
    >
      {steps.map((step, i) => {
        const state = stepState(step, current);
        const isLast = i === total - 1;

        return (
          <Fragment key={step}>
            <div className="flex flex-col items-center">
              <StepCircle state={state} number={step} />
              <StepLabel state={state} label={state === 'act' ? activeLabel : undefined} />
            </div>

            {!isLast ? <StepLine state={lineState(step, current)} /> : null}
          </Fragment>
        );
      })}
    </div>
  );
}

/** Figma Stepper-UI frame — h 84px, pt 18px, fixed width per type */
export function StepperUI({ type, currentStep, labels, className }: StepperProps) {
  return (
    <div
      className={cn('flex h-[84px] items-start justify-center pt-[18px]', className)}
      style={{ width: STEPPER_WIDTH[type] }}
    >
      <Stepper type={type} currentStep={currentStep} labels={labels} />
    </div>
  );
}
