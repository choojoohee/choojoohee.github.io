'use client';

import { useState } from 'react';
import clsx from 'clsx';

export type RankingSortField = 'rank' | 'index' | 'name';

export interface RankingSubjectScore {
  std?: number | null;
  pct?: number | null;
  grade?: number | null;
}

export interface RankingRow {
  rank: number;
  number: string;
  name: string;
  koreanHistory?: string;
  korean?: RankingSubjectScore;
  math?: RankingSubjectScore;
  english?: string;
  inquiry1?: RankingSubjectScore;
  inquiry2?: RankingSubjectScore;
  total?: number | string;
}

export interface RankingTableProps {
  title: string;
  rows: RankingRow[];
  /** 좌측 두 번째 컬럼 라벨 */
  indexLabel?: '번호' | '학번';
  /** 마지막 합계 컬럼 라벨 */
  totalLabel?: '백분위 합계' | '표준합계';
  sortField?: RankingSortField;
  onSortChange?: (field: RankingSortField) => void;
  className?: string;
}

function fmtRow(std?: number | null, pct?: number | null, grade?: number | null) {
  if (std == null && pct == null && grade == null) {
    return <span className="text-white/15">—</span>;
  }
  return (
    <span className="text-[14px] leading-[18px]">
      {std != null && (
        <>
          <span className="text-white/50">표 </span>
          <span className="font-semibold text-white">{std}</span>{' '}
        </>
      )}
      {pct != null && (
        <>
          <span className="text-white/50">백 </span>
          <span className="font-semibold text-white">{pct}</span>{' '}
        </>
      )}
      {grade != null && (
        <>
          <span className="text-white/50">등 </span>
          <span className="font-semibold text-white">{grade}</span>
        </>
      )}
    </span>
  );
}

const SORT_LABELS: Record<RankingSortField, string> = {
  rank: '순위',
  index: '번호',
  name: '이름',
};

export function RankingTable({
  title,
  rows,
  indexLabel = '번호',
  totalLabel = '백분위 합계',
  sortField: sortFieldProp,
  onSortChange,
  className,
}: RankingTableProps) {
  const [internalSort, setInternalSort] = useState<RankingSortField>('rank');
  const sortField = sortFieldProp ?? internalSort;

  const handleSort = (field: RankingSortField) => {
    if (onSortChange) onSortChange(field);
    else setInternalSort(field);
  };

  const sortLabels: Record<RankingSortField, string> = {
    ...SORT_LABELS,
    index: indexLabel,
  };

  const subjectHeaders = ['한국사', '국어', '수학', '영어', '탐구1', '탐구2', totalLabel];

  return (
    <div className={clsx('w-full rounded-[16px] border border-black p-[2px]', className)}>
      {/* Title + Sort toggle */}
      <div className="bg-black rounded-t-[14px] flex items-center justify-between px-[20px] pt-[12px] pb-[16px]">
        <span className="text-[20px] text-white font-normal leading-[28px] tracking-[-0.5px]">{title}</span>
        <div className="flex items-center bg-white/10 border border-white/20 rounded-[8px] h-[32px] px-[6px] py-[4px] gap-[6px]">
          {(['rank', 'index', 'name'] as const).map((field, i) => (
            <div key={field} className="flex items-center gap-[6px]">
              {i > 0 && <div className="w-[1px] h-[14px] bg-white/15" />}
              <button
                type="button"
                onClick={() => handleSort(field)}
                className={clsx(
                  'px-[4px] py-[2px] rounded-[4px] text-[16px] leading-[18px] tracking-[-0.4px] transition-all',
                  sortField === field
                    ? 'bg-white/90 text-[#191919] font-bold'
                    : 'text-white/40 hover:text-white/60',
                )}
              >
                {sortLabels[field]}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Column headers */}
      <div className="flex items-center bg-[#111] py-[16px] border-b border-black">
        <div className="flex gap-[16px] px-[20px]">
          <span className="w-[52px] text-[14px] text-white/60 leading-[18px] tracking-[-0.35px]">순위</span>
          <span className="w-[52px] text-[14px] text-white/60 leading-[18px] tracking-[-0.35px]">{indexLabel}</span>
          <span className="w-[65px] text-[14px] text-white/60 leading-[18px] tracking-[-0.35px]">이름</span>
        </div>
        <div className="flex-1 flex items-center justify-between px-[20px]">
          {subjectHeaders.map((h) => (
            <span
              key={h}
              className={clsx(
                'text-[14px] text-white/60 leading-[18px] tracking-[-0.35px]',
                h === '한국사' || h === '영어' ? 'w-[36px]' : h === totalLabel ? 'w-[48px]' : 'w-[110px]',
              )}
            >
              {h}
            </span>
          ))}
        </div>
      </div>

      {/* Data rows */}
      {rows.map((row, idx) => {
        const isLast = idx === rows.length - 1;
        return (
          <div
            key={`${row.rank}-${row.number}-${idx}`}
            className={clsx(
              'flex items-center py-[16px] hover:bg-white/10 transition-colors cursor-pointer',
              !isLast ? 'border-b border-black' : 'rounded-b-[14px]',
            )}
          >
            <div className="flex gap-[16px] items-center px-[20px]">
              <span className="w-[52px] text-[16px] text-white leading-[24px]">{row.rank}</span>
              <span className="w-[52px] text-[16px] text-white leading-[24px]">{row.number}</span>
              <div className="w-[65px] flex items-center gap-[8px]">
                <div className="size-[16px] rounded-full overflow-hidden shrink-0 bg-[#875FFF]/20 flex items-center justify-center">
                  <svg width="9" height="9" viewBox="0 0 10 10" fill="#875FFF" aria-hidden>
                    <path d="M5 1l1 3h3L6.5 6l1 3L5 7.5 2.5 9l1-3L1 4h3z" />
                  </svg>
                </div>
                <span className="text-[16px] text-white/70 tracking-[-0.4px] truncate">{row.name}</span>
              </div>
            </div>
            <div className="flex-1 flex items-center justify-between px-[20px]">
              <span className="w-[36px] text-[14px] text-white">{row.koreanHistory ?? '—'}</span>
              <span className="w-[110px]">{fmtRow(row.korean?.std, row.korean?.pct, row.korean?.grade)}</span>
              <span className="w-[110px]">{fmtRow(row.math?.std, row.math?.pct, row.math?.grade)}</span>
              <span className="w-[36px] text-[14px] text-white">{row.english ?? '—'}</span>
              <span className="w-[110px]">{fmtRow(row.inquiry1?.std, row.inquiry1?.pct, row.inquiry1?.grade)}</span>
              <span className="w-[110px]">{fmtRow(row.inquiry2?.std, row.inquiry2?.pct, row.inquiry2?.grade)}</span>
              <span className="w-[48px] text-[14px] text-white font-semibold text-center">{row.total ?? '—'}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
