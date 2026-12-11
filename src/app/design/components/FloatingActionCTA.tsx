'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import clsx from 'clsx';

export interface FloatingActionEntry {
  id: string;
  label: string;
}

export interface FloatingActionCTAProps {
  /** 좌측 셀렉터 라벨 (entries가 있으면 선택값으로 대체됨) */
  label: string;
  /** 드롭다운 옵션. 비우면 셀렉터는 정적 텍스트로 렌더 */
  entries?: FloatingActionEntry[];
  /** 초기 선택 id (미지정 시 첫 항목) */
  defaultSelectedId?: string;
  onSelect?: (id: string) => void;
  /** 우측 액션 버튼 라벨 */
  actionLabel: string;
  onAction?: () => void;
  /**
   * true(기본): 뷰포트 우하단 고정.
   * false: 인라인 — 가이드/카드 임베드용.
   */
  fixed?: boolean;
  /** fixed일 때 사이드바 폭만큼 좌측 오프셋 */
  leftOffset?: number;
  className?: string;
}

export function FloatingActionCTA({
  label,
  entries,
  defaultSelectedId,
  onSelect,
  actionLabel,
  onAction,
  fixed = true,
  leftOffset = 0,
  className = '',
}: FloatingActionCTAProps) {
  const hasEntries = !!entries && entries.length > 0;
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<string | undefined>(
    defaultSelectedId ?? entries?.[0]?.id,
  );

  const currentLabel = hasEntries
    ? entries!.find((e) => e.id === selected)?.label ?? label
    : label;

  const handleSelect = (id: string) => {
    setSelected(id);
    setOpen(false);
    onSelect?.(id);
  };

  const pill = (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 300, damping: 25 }}
      className={clsx(
        'BorderShiny rounded-full h-[60px] flex items-center gap-[20px] pl-[30px] pr-[8px] transition-all duration-300 ease-in-out shadow-[0_10px_20px_var(--wh30)]',
        className,
      )}
    >
      {/* ─── Selector ─── */}
      <div className="relative">
        <button
          type="button"
          onClick={() => hasEntries && setOpen((v) => !v)}
          className={clsx(
            'flex items-center gap-[4px] text-white transition-colors',
            hasEntries ? 'hover:text-white/70 cursor-pointer' : 'cursor-default',
          )}
        >
          <span className="text-[16px] leading-[24px] whitespace-nowrap">{currentLabel}</span>
          {hasEntries && (
            <span
              className={clsx(
                'material-symbols-outlined text-[20px] leading-none transition-transform',
                open && 'rotate-180',
              )}
            >
              arrow_drop_down
            </span>
          )}
        </button>

        <AnimatePresence>
          {open && hasEntries && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              className="absolute bottom-full left-0 mb-3 w-[260px] bg-[#24222f] border border-white/15 rounded-[12px] shadow-2xl py-[6px] max-h-[300px] overflow-y-auto scrollbar-hide z-[10]"
            >
              {entries!.map((e) => {
                const isSelected = selected === e.id;
                return (
                  <button
                    type="button"
                    key={e.id}
                    onClick={() => handleSelect(e.id)}
                    className={clsx(
                      'w-full flex items-center gap-2 px-4 py-2.5 text-[16px] transition-colors cursor-pointer text-left',
                      isSelected
                        ? 'text-white bg-[var(--primary)] font-bold'
                        : 'text-white/70 hover:bg-white/10',
                    )}
                  >
                    {isSelected && (
                      <span
                        className="material-symbols-rounded text-[20px]"
                        style={{ fontVariationSettings: "'FILL' 1" }}
                      >
                        check_circle
                      </span>
                    )}
                    <span>{e.label}</span>
                  </button>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ─── Action Button ─── */}
      <motion.button
        type="button"
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        onClick={onAction}
        className="relative rounded-full px-[20px] py-[10px] text-[16px] font-semibold text-white border border-white/[0.18] shadow-[0_4px_4px_rgba(0,0,0,0.25)] overflow-hidden cursor-pointer"
      >
        <div className="CTAtypeC absolute inset-0 rounded-full" />
        <div className="absolute inset-0 rounded-full shadow-[inset_0_4px_4px_rgba(255,255,255,0.25)]" />
        <span className="relative z-10 whitespace-nowrap">{actionLabel}</span>
      </motion.button>
    </motion.div>
  );

  if (!fixed) return pill;

  return (
    <div
      className="fixed bottom-[40px] right-0 z-30 flex justify-center pointer-events-none transition-all duration-300"
      style={{ left: leftOffset }}
    >
      <div className="pointer-events-auto">{pill}</div>
    </div>
  );
}
