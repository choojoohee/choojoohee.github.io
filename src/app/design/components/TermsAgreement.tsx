'use client';

import * as React from 'react';
import { useCallback, useMemo, useState, type ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { BottomCTA, type BottomCTAPlacement } from './CTAbottom';

export type TermsAgreementKind = 'required' | 'optional';

export interface TermsAgreementItem {
  id: string;
  label: string;
  kind: TermsAgreementKind;
}

/** 필수 약관이 모두 체크됐는지 */
export function areRequiredTermsAgreed(
  items: TermsAgreementItem[],
  checkedIds: string[],
): boolean {
  const set = new Set(checkedIds);
  return items.filter((i) => i.kind === 'required').every((i) => set.has(i.id));
}

function CheckCircle({ active, tone = 'item' }: { active: boolean; tone?: 'all' | 'item' }) {
  const backgroundColor =
    tone === 'all'
      ? active
        ? 'var(--blue700)'
        : 'var(--bg900)'
      : active
        ? 'var(--primary)'
        : 'var(--bg200)';
  return (
    <span
      aria-hidden
      className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full transition-colors"
      style={{ backgroundColor, color: 'var(--wh100)' }}
    >
      <svg width="14" height="14" viewBox="0 0 20 20" fill="none">
        <path
          d="M4 10l4 4 8-8"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

export interface TermsAgreementProps {
  items: TermsAgreementItem[];
  /** controlled 체크 id 목록 */
  checkedIds?: string[];
  /** uncontrolled 초기 체크 id 목록 */
  defaultCheckedIds?: string[];
  onCheckedChange?: (ids: string[], allChecked: boolean) => void;
  onView?: (item: TermsAgreementItem) => void;
  allLabel?: string;
  viewLabel?: string;
  className?: string;
}

export function TermsAgreement({
  items,
  checkedIds,
  defaultCheckedIds,
  onCheckedChange,
  onView,
  allLabel = '전체 동의',
  viewLabel = '보기',
  className,
}: TermsAgreementProps) {
  const isControlled = checkedIds !== undefined;
  const [internalIds, setInternalIds] = useState<string[]>(defaultCheckedIds ?? []);
  const currentIds = isControlled ? checkedIds! : internalIds;

  const checkedSet = useMemo(() => new Set(currentIds), [currentIds]);
  const allChecked = items.length > 0 && items.every((i) => checkedSet.has(i.id));

  const commit = useCallback(
    (nextIds: string[]) => {
      const next = items.filter((i) => nextIds.includes(i.id)).map((i) => i.id);
      if (!isControlled) setInternalIds(next);
      onCheckedChange?.(next, items.length > 0 && items.every((i) => next.includes(i.id)));
    },
    [isControlled, items, onCheckedChange],
  );

  const toggleAll = useCallback(() => {
    commit(allChecked ? [] : items.map((i) => i.id));
  }, [allChecked, commit, items]);

  const toggleItem = useCallback(
    (id: string) => {
      commit(checkedSet.has(id) ? currentIds.filter((x) => x !== id) : [...currentIds, id]);
    },
    [checkedSet, commit, currentIds],
  );

  return (
    <div className={cn('flex w-full flex-col gap-3', className)}>
      <button
        type="button"
        onClick={toggleAll}
        className="flex w-full items-center gap-3 rounded-xl px-4 py-[18px] text-left transition-colors"
        style={{
          backgroundColor: allChecked ? 'var(--blue200)' : 'var(--bg100)',
        }}
      >
        <CheckCircle active={allChecked} tone="all" />
        <span
          className="text-[18px] font-semibold tracking-tight"
          style={{ color: allChecked ? 'var(--blue700)' : 'var(--blue900)' }}
        >
          {allLabel}
        </span>
      </button>

      <div className="flex flex-col">
        {items.map((item) => {
          const checked = checkedSet.has(item.id);
          return (
            <div key={item.id} className="flex items-center gap-3 px-4 py-2.5">
              <button
                type="button"
                onClick={() => toggleItem(item.id)}
                className="flex min-w-0 flex-1 items-center gap-3 text-left"
              >
                <CheckCircle active={checked} tone="item" />
                <span
                  className="truncate text-[16px]"
                  style={{ color: checked ? 'var(--wh100)' : 'var(--wh60)' }}
                >
                  <span className="mr-1 font-medium" style={{ color: 'var(--primary)' }}>
                    {item.kind === 'required' ? '(필수)' : '(선택)'}
                  </span>
                  {item.label}
                </span>
              </button>
              {onView && (
                <button
                  type="button"
                  onClick={() => onView(item)}
                  className="shrink-0 text-[14px] underline underline-offset-2 transition-opacity hover:opacity-70"
                  style={{ color: 'var(--wh60)' }}
                >
                  {viewLabel}
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export interface TermsAgreementWithCTAProps {
  items: TermsAgreementItem[];
  nextLabel?: string;
  onView?: (item: TermsAgreementItem) => void;
  onNext?: () => void;
  header?: ReactNode;
  allLabel?: string;
  viewLabel?: string;
  className?: string;
  ctaPlacement?: BottomCTAPlacement;
}

export function TermsAgreementWithCTA({
  items,
  nextLabel = '다음',
  onView,
  onNext,
  header,
  allLabel,
  viewLabel,
  className,
  ctaPlacement = 'inline',
}: TermsAgreementWithCTAProps) {
  const [checkedIds, setCheckedIds] = useState<string[]>([]);
  const requiredOk = areRequiredTermsAgreed(items, checkedIds);

  return (
    <div className={cn('flex w-full min-h-0 flex-col', className)}>
      {header && <div className="shrink-0 px-5 pt-2">{header}</div>}

      <div className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden px-1">
        <TermsAgreement
          items={items}
          checkedIds={checkedIds}
          onCheckedChange={(ids) => setCheckedIds(ids)}
          onView={onView}
          allLabel={allLabel}
          viewLabel={viewLabel}
        />
      </div>

      <BottomCTA
        placement={ctaPlacement}
        className="px-5"
        type={requiredOk ? 'enabled' : 'disable'}
        primaryLabel={nextLabel}
        onPrimaryClick={() => requiredOk && onNext?.()}
      />
    </div>
  );
}

export default TermsAgreement;
