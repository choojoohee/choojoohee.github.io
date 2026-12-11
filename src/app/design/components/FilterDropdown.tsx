'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import clsx from 'clsx';

export interface FilterDropdownItem {
  id: string;
  label: string;
  count?: number;
}

export interface FilterDropdownProps {
  value: string;
  onChange: (id: string) => void;
  /** 드롭다운 목록 (pinnedItem 아래, 구분선 이후) */
  items: FilterDropdownItem[];
  /** 상단 고정 옵션 (예: 전체 그룹). 있으면 구분선으로 분리 */
  pinnedItem?: FilterDropdownItem;
  /** 트리거 너비 */
  width?: number;
  /** 패널 너비 */
  panelWidth?: number;
  /** 선택값이 없을 때 표시 */
  placeholder?: string;
  className?: string;
}

export function FilterDropdown({
  value,
  onChange,
  items,
  pinnedItem,
  width = 220,
  panelWidth = 240,
  placeholder = '선택',
  className,
}: FilterDropdownProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const allItems = pinnedItem ? [pinnedItem, ...items] : items;
  const selected = allItems.find((i) => i.id === value);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const select = (id: string) => {
    onChange(id);
    setOpen(false);
  };

  return (
    <div className={clsx('relative', className)} ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="bg-white/10 border border-white/20 h-[32px] rounded-[8px] flex items-center justify-between pl-[16px] pr-[4px] cursor-pointer hover:bg-white/15 transition-colors w-full"
        style={{ width }}
      >
        <div className="flex items-center gap-[8px] min-w-0">
          <span className="text-white font-bold text-[16px] tracking-[-0.4px] truncate">
            {selected?.label ?? placeholder}
          </span>
          {selected?.count != null && (
            <span className="text-white/30 text-[14px] shrink-0">{selected.count}</span>
          )}
        </div>
        <ChevronDown
          size={20}
          className={clsx('text-white/70 shrink-0 transition-transform', open && 'rotate-180')}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -4, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.98 }}
            transition={{ duration: 0.15, ease: 'easeOut' }}
            className="absolute top-full left-0 mt-2 bg-[#191919] border border-white/15 rounded-[12px] shadow-2xl z-30 py-2 max-h-[300px] overflow-y-auto scrollbar-hide"
            style={{ width: panelWidth }}
          >
            {pinnedItem && (
              <>
                <button
                  type="button"
                  onClick={() => select(pinnedItem.id)}
                  className={clsx(
                    'w-full text-left px-4 py-2.5 hover:bg-white/5 transition-colors text-[15px]',
                    value === pinnedItem.id ? 'text-[var(--primary100)] font-semibold' : 'text-white/80',
                  )}
                >
                  {pinnedItem.label}
                </button>
                <div className="h-[1px] w-full bg-white/5 my-1" />
              </>
            )}
            {items.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => select(item.id)}
                className={clsx(
                  'w-full flex items-center justify-between px-4 py-2.5 hover:bg-white/5 transition-colors text-[15px]',
                  value === item.id ? 'text-[var(--primary100)] font-semibold' : 'text-white/80',
                )}
              >
                <span className="truncate pr-3">{item.label}</span>
                {item.count != null && (
                  <span className="text-white/30 text-xs shrink-0">{item.count}</span>
                )}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/** 카운트 없는 단순 필터 (학년 등) */
export interface SimpleFilterDropdownProps {
  value: string;
  onChange: (id: string) => void;
  items: FilterDropdownItem[];
  width?: number;
  className?: string;
}

export function SimpleFilterDropdown({
  value,
  onChange,
  items,
  width = 120,
  className,
}: SimpleFilterDropdownProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const selected = items.find((i) => i.id === value);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  return (
    <div className={clsx('relative', className)} ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="bg-white/10 border border-white/20 h-[32px] rounded-[8px] flex items-center justify-between pl-[16px] pr-[8px] cursor-pointer hover:bg-white/15 transition-colors gap-[8px]"
        style={{ minWidth: width }}
      >
        <span className="text-white font-bold text-[16px] tracking-[-0.4px]">{selected?.label}</span>
        <ChevronDown
          size={20}
          className={clsx('text-white/70 transition-transform', open && 'rotate-180')}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.12 }}
            className="absolute top-[36px] left-0 min-w-[140px] bg-[#1a1a1a] border border-white/15 rounded-[8px] shadow-xl py-[4px] z-30"
          >
            {items.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => { onChange(item.id); setOpen(false); }}
                className={clsx(
                  'w-full text-left px-4 py-2.5 text-[15px] hover:bg-white/5 transition-colors',
                  value === item.id ? 'text-[var(--primary100)] font-semibold' : 'text-white/80',
                )}
              >
                {item.label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
