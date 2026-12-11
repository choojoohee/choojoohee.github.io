'use client';

import clsx from 'clsx';

export type ScoreType = 'real' | 'mock';

export interface ScoreTableRow {
  /** 행 라벨 (선택과목 / 표준점수 / 백분위 / 등급 …) */
  label: string;
  /** 컬럼(영역 라벨 제외) 수만큼의 값. 빈 값은 '' */
  values: string[];
}

export interface ScoreTableProps {
  /** 헤더 시험명 */
  examLabel: string;
  /** 실채점(real) → 초록 '실', 가채점(mock) → 빨강 '가' 뱃지 */
  scoreType?: ScoreType;
  /** "최근 등록 일시 ..." 우측 텍스트 */
  updatedAt?: string;
  /** 가채점 환산 표기 안내 노출 */
  converted?: boolean;
  /** 첫 컬럼은 '영역'(행 라벨 컬럼) */
  columns: readonly string[];
  rows: ScoreTableRow[];
  className?: string;
}

const cellBase =
  'flex-1 min-w-0 p-[10px] text-center text-[16px] leading-[24px] border-b border-white/10';

export function ScoreTable({
  examLabel,
  scoreType,
  updatedAt,
  converted = false,
  columns,
  rows,
  className,
}: ScoreTableProps) {
  return (
    <div className={clsx('w-full rounded-[16px] border border-black p-[2px]', className)}>
      {/* Header */}
      <div className="bg-black rounded-t-[14px] flex items-center justify-between px-[20px] pt-[12px] pb-[16px]">
        <div className="flex items-center gap-[8px]">
          {scoreType && (
            <span
              className={clsx(
                'size-[20px] flex items-center justify-center border rounded-full text-[10px] font-bold leading-[18px] tracking-[-0.25px]',
                scoreType === 'real'
                  ? 'border-[#14ca74] text-[#14ca74]'
                  : 'border-[#ff5a65] text-[#ff5a65]',
              )}
            >
              {scoreType === 'real' ? '실' : '가'}
            </span>
          )}
          <span className="text-[20px] text-white font-semibold leading-[28px]">{examLabel}</span>
          {converted && (
            <span
              className="text-[14px] text-[var(--warning)] whitespace-nowrap ml-[4px]"
              title="가채점 원점수를 표/백/등 기준으로 환산해 보여주는 중"
            >
              가채점 → 환산 표기
            </span>
          )}
        </div>
        {updatedAt && (
          <span className="text-[14px] text-white/40 leading-[20px]">최근 등록 일시  {updatedAt}</span>
        )}
      </div>

      {/* Table */}
      <div className="w-full">
        {/* Header row */}
        <div className="flex w-full">
          {columns.map((col, ci) => (
            <div
              key={`h-${ci}`}
              className={clsx(cellBase, 'bg-[#111] text-white/60', ci < columns.length - 1 && 'border-r')}
            >
              {col}
            </div>
          ))}
        </div>

        {/* Data rows */}
        {rows.map((row, ri) => {
          const isLast = ri === rows.length - 1;
          const lastDataIdx = row.values.length - 1;
          return (
            <div key={row.label} className="flex w-full">
              <div className={clsx(cellBase, 'bg-[#111] text-white/60 border-r', isLast && 'rounded-bl-[14px]')}>
                {row.label}
              </div>
              {row.values.map((v, ci) => (
                <div
                  key={`${ri}-${ci}`}
                  className={clsx(
                    cellBase,
                    'text-white',
                    ci < lastDataIdx && 'border-r',
                    isLast && ci === lastDataIdx && 'rounded-br-[14px]',
                  )}
                >
                  {v || '\u00A0'}
                </div>
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── 프리셋 컬럼 ────────────────────────────────────────────────────────────────
export const SCORE_COLUMNS_G3 = ['영역', '한국사', '국어', '수학', '영어', '탐구', '탐구', '제2외국어/한문'] as const;
export const SCORE_COLUMNS_G12 = ['영역', '한국사', '국어', '수학', '영어', '통합사회', '통합과학'] as const;
