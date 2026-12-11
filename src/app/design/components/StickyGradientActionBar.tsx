'use client';

import { Trash2, Pencil, Download, Share2 } from 'lucide-react';
import clsx from 'clsx';
import StickyButton, { StickyDivider, StickyAction } from '@/components/common/StickyButton';

export interface StickyGradientActionBarProps {
  /** 리포트 생성 후 — PDF 저장 + 리포트 공유 */
  showReport?: boolean;
  /** true: 모바일 라벨 / false: PC 라벨 / undefined: sm 반응형 */
  mobile?: boolean;
  /** true(기본): 뷰포트 하단 고정 */
  fixed?: boolean;
  /** fixed일 때 좌측 오프셋(px). sidebarOpen ? 286 : 0 */
  leftOffset?: number;
  className?: string;
}

function ResponsiveLabel({
  pc,
  mobile,
  forceMobile,
}: {
  pc: string;
  mobile: string;
  forceMobile?: boolean;
}) {
  if (forceMobile === true) return <span className="text-xs">{mobile}</span>;
  if (forceMobile === false) return <span>{pc}</span>;
  return (
    <>
      <span className="hidden sm:inline">{pc}</span>
      <span className="inline sm:hidden text-xs">{mobile}</span>
    </>
  );
}

function ShimmerPdfLabel({ forceMobile }: { forceMobile?: boolean }) {
  const shimmer =
    'relative animate-shimmer bg-gradient-to-r from-white via-yellow-200 to-white bg-[length:200%_100%] bg-clip-text';

  if (forceMobile === true) {
    return <span className={clsx('text-xs', shimmer)}>PDF 저장</span>;
  }
  if (forceMobile === false) {
    return <span className={shimmer}>결과 PDF 저장</span>;
  }
  return (
    <>
      <span className={clsx('hidden sm:inline', shimmer)}>결과 PDF 저장</span>
      <span className={clsx('inline sm:hidden text-xs', shimmer)}>PDF 저장</span>
    </>
  );
}

function ActionBarContent({
  showReport = true,
  mobile,
}: Pick<StickyGradientActionBarProps, 'showReport' | 'mobile'>) {
  return (
    <>
      <StickyAction gap="tight" withGroup danger>
        <Trash2 size={20} className="group-hover:text-red-300 transition-colors" />
        <ResponsiveLabel pc="성적표 삭제" mobile="성적 삭제" forceMobile={mobile} />
      </StickyAction>

      <StickyDivider />

      <StickyAction gap="tight">
        <Pencil size={20} />
        <ResponsiveLabel pc="성적표 수정" mobile="성적 수정" forceMobile={mobile} />
      </StickyAction>

      {showReport && (
        <>
          <StickyDivider />
          <StickyAction gap="tight" withGroup className="relative">
            <div className="absolute -inset-2 bg-white/10 rounded-lg blur opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <Download size={20} className="relative group-hover:animate-bounce" />
            <ShimmerPdfLabel forceMobile={mobile} />
          </StickyAction>
        </>
      )}

      <StickyDivider />

      <StickyAction gap="tight" withGroup>
        <Share2 size={20} className="group-hover:animate-pulse" />
        <ResponsiveLabel pc="리포트 공유" mobile="리포트 공유" forceMobile={mobile} />
      </StickyAction>
    </>
  );
}

const BAR_CLASS =
  'w-auto flex items-center justify-between h-[60px] px-[30px] sm:px-[40px] py-0';

/** 가이드 프리뷰용 — fixed wrapper 없이 BorderShiny 바만 */
export function StickyGradientActionBarInline({
  showReport = true,
  mobile,
  className,
}: StickyGradientActionBarProps) {
  return (
    <div
      className={clsx('BorderShiny', BAR_CLASS, className)}
      style={{ boxShadow: '0 10px 20px var(--wh30)' }}
    >
      <ActionBarContent showReport={showReport} mobile={mobile} />
    </div>
  );
}

export function StickyGradientActionBar({
  showReport = true,
  mobile,
  fixed = true,
  leftOffset = 0,
  className,
}: StickyGradientActionBarProps) {
  const leftPosition = leftOffset === 286 ? 'left-[286px]' : leftOffset === 0 ? 'left-0' : `left-[${leftOffset}px]`;

  if (!fixed) {
    return (
      <StickyGradientActionBarInline
        showReport={showReport}
        mobile={mobile}
        className={className}
      />
    );
  }

  return (
    <StickyButton leftPosition={leftPosition} className={clsx(BAR_CLASS, className)}>
      <ActionBarContent showReport={showReport} mobile={mobile} />
    </StickyButton>
  );
}
