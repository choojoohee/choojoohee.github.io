'use client';

import { UserPlus, ArrowRightLeft, Trash2, type LucideIcon } from 'lucide-react';
import clsx from 'clsx';

export interface BulkActionIconItem {
  id: string;
  label: string;
  icon: LucideIcon;
  onClick?: () => void;
  /** 삭제 등 위험 액션 — hover 시 red-500 */
  variant?: 'default' | 'danger';
}

export interface BulkActionToolbarProps {
  primaryLabel?: string;
  onPrimaryClick?: () => void;
  iconActions?: BulkActionIconItem[];
  /** true(기본): 화면 하단 중앙 고정 */
  fixed?: boolean;
  className?: string;
}

const DEFAULT_ICON_ACTIONS: BulkActionIconItem[] = [
  { id: 'add', label: '프로필 추가', icon: UserPlus },
  { id: 'move', label: '선택된 학생 그룹 이동', icon: ArrowRightLeft },
  { id: 'delete', label: '선택된 학생 삭제', icon: Trash2, variant: 'danger' },
];

function ToolbarIconButton({ label, icon: Icon, onClick, variant = 'default' }: BulkActionIconItem) {
  return (
    <div className="relative group">
      <button
        type="button"
        onClick={onClick}
        className={clsx(
          'text-[#191919] hover:scale-130 active:scale-95 transition-all cursor-pointer',
          variant === 'danger' ? 'hover:text-red-500' : 'hover:text-[var(--primary)]',
        )}
      >
        <Icon size={22} />
      </button>
      <div
        className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 text-[14px] text-white bg-black rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none"
      >
        {label}
      </div>
    </div>
  );
}

function ToolbarBody({
  primaryLabel,
  onPrimaryClick,
  iconActions,
  className,
}: Omit<BulkActionToolbarProps, 'fixed'>) {
  return (
    <div
      className={clsx(
        'bg-white h-[54px] border border-white/20 rounded-[16px] flex items-center px-[20px] shadow-[0_8px_32px_rgba(0,0,0,0.5)] pointer-events-auto',
        className,
      )}
    >
      <button
        type="button"
        onClick={onPrimaryClick}
        className="flex items-center gap-[12px] group/cta px-2 cursor-pointer"
      >
        <img
          src="/qupid-ai/images/ico-excel.svg"
          alt=""
          width={22}
          height={20}
          className="w-[22px] h-[20px] group-hover/cta:scale-130 transition-transform"
        />
        <span className="text-[#191919] font-semibold text-[16px] tracking-[-0.4px]">{primaryLabel}</span>
      </button>

      <div className="w-[1px] h-[28px] bg-black/10 ml-[28px] mr-[20px]" />

      <div className="flex items-center gap-[24px]">
        {(iconActions ?? DEFAULT_ICON_ACTIONS).map((action) => (
          <ToolbarIconButton key={action.id} {...action} />
        ))}
      </div>
    </div>
  );
}

export function BulkActionToolbar({
  primaryLabel = '성적 일괄 등록',
  onPrimaryClick,
  iconActions,
  fixed = true,
  className,
}: BulkActionToolbarProps) {
  const body = (
    <ToolbarBody
      primaryLabel={primaryLabel}
      onPrimaryClick={onPrimaryClick}
      iconActions={iconActions}
      className={className}
    />
  );

  if (!fixed) return body;

  return (
    <div className="absolute bottom-[40px] left-1/2 -translate-x-1/2 flex items-end gap-[16px] z-20 pointer-events-none">
      {body}
    </div>
  );
}
