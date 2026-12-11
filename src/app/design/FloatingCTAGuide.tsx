'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import clsx from 'clsx';
import { FloatingActionCTA } from './components/FloatingActionCTA';
import { BulkActionToolbar } from './components/BulkActionToolbar';
import { StickyGradientActionBar, StickyGradientActionBarInline } from './components/StickyGradientActionBar';
import { GuideHeader } from './GuideHeader';
import { GuideSection } from './GuideSectionComponent';
import { UserPlus, ArrowRightLeft, Trash2, Pencil, Download, Share2 } from 'lucide-react';

const EXAM_ENTRIES = [
  { id: 'r7-prov', label: '26년 7월 학력평가 (가채점)' },
  { id: 'r6-prov', label: '26년 6월 모의평가 (가채점)' },
  { id: 'r5-real', label: '26년 5월 학력평가' },
  { id: 'r4-real', label: '26년 4월 학력평가' },
];

/** 실제 화면(MockExamManagerClient)과 동일한 Tailwind 마크업 — 컴포넌트 없이 그대로 사용 */
function FloatingCTARawDemo() {
  const [selectorOpen, setSelectorOpen] = useState(false);
  const selectedLabel = '26년 7월 학력평가 (가채점)';

  return (
    <div className="relative flex justify-center py-[8px]">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, type: 'spring', stiffness: 300, damping: 25 }}
        className="BorderShiny rounded-full h-[60px] flex items-center gap-[20px] pl-[30px] pr-[8px] transition-all duration-300 ease-in-out shadow-[0_10px_20px_var(--wh30)]"
      >
        {/* Exam selector dropdown */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setSelectorOpen((v) => !v)}
            className="flex items-center gap-[4px] text-white hover:text-white/70 transition-colors cursor-pointer"
          >
            <span className="text-[16px] leading-[24px]">{selectedLabel}</span>
            <span
              className={clsx(
                'material-symbols-outlined text-[20px] leading-none transition-transform',
                selectorOpen && 'rotate-180',
              )}
            >
              arrow_drop_down
            </span>
          </button>

          <AnimatePresence>
            {selectorOpen && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                className="absolute bottom-full left-0 mb-3 w-[260px] bg-[#24222f] border border-white/15 rounded-[12px] shadow-2xl py-[6px] max-h-[300px] overflow-y-auto scrollbar-hide z-[10]"
              >
                {EXAM_ENTRIES.map((entry) => (
                  <button
                    key={entry.id}
                    type="button"
                    onClick={() => setSelectorOpen(false)}
                    className={clsx(
                      'w-full flex items-center gap-2 px-4 py-2.5 text-[16px] transition-colors cursor-pointer',
                      entry.id === 'r7-prov'
                        ? 'text-white bg-[var(--primary)] font-bold'
                        : 'text-white/70 hover:bg-white/10',
                    )}
                  >
                    {entry.id === 'r7-prov' && (
                      <span
                        className="material-symbols-rounded"
                        style={{ fontVariationSettings: "'FILL' 1" }}
                      >
                        check_circle
                      </span>
                    )}
                    <span>{entry.label}</span>
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Action button */}
        <button
          type="button"
          className="relative rounded-full px-[20px] py-[10px] text-[16px] font-semibold text-white border border-white/[0.18] shadow-[0_4px_4px_rgba(0,0,0,0.25)] overflow-hidden cursor-pointer"
        >
          <div className="CTAtypeC absolute inset-0 rounded-full" />
          <div className="absolute inset-0 rounded-full" />
          <span className="relative z-10">성적 수정</span>
        </button>
      </motion.div>
    </div>
  );
}

const RAW_TAILWIND_CODE = `{/* fixed wrapper — 사이드바 열림 시 left: 286px */}
<div
  className="fixed bottom-[40px] right-0 z-30 flex justify-center pointer-events-none transition-all duration-300"
  style={{ left: sidebarOpen ? '286px' : '0px' }}
>
  <div className="pointer-events-auto">
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3, type: 'spring', stiffness: 300, damping: 25 }}
      className="BorderShiny rounded-full h-[60px] flex items-center gap-[20px] pl-[30px] pr-[8px] transition-all duration-300 ease-in-out shadow-[0_10px_20px_var(--wh30)]"
    >
      {/* 좌측 셀렉터 */}
      <div className="relative">
        <button
          onClick={() => setSelectorOpen(!selectorOpen)}
          className="flex items-center gap-[4px] text-white hover:text-white/70 transition-colors cursor-pointer"
        >
          <span className="text-[16px] leading-[24px]">{selectedLabel}</span>
          <span className={clsx(
            'material-symbols-outlined text-[20px] leading-none transition-transform',
            selectorOpen && 'rotate-180',
          )}>
            arrow_drop_down
          </span>
        </button>

        {/* 드롭다운 — bottom-full 로 위로 펼침 */}
        <AnimatePresence>
          {selectorOpen && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              className="absolute bottom-full left-0 mb-3 w-[260px] bg-[#24222f] border border-white/15 rounded-[12px] shadow-2xl py-[6px] max-h-[300px] overflow-y-auto scrollbar-hide"
            >
              {/* ... entries map ... */}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* 우측 액션 버튼 */}
      <button className="relative rounded-full px-[20px] py-[10px] text-[16px] font-semibold text-white border border-white/[0.18] shadow-[0_4px_4px_rgba(0,0,0,0.25)] overflow-hidden cursor-pointer">
        <div className="CTAtypeC absolute inset-0 rounded-full" />
        <div className="absolute inset-0 rounded-full" />
        <span className="relative z-10">성적 수정</span>
      </button>
    </motion.div>
  </div>
</div>`;

const COMPONENT_CODE = `import { FloatingActionCTA } from '@/app/design/components/FloatingActionCTA';

<FloatingActionCTA
  fixed
  leftOffset={sidebarOpen ? 286 : 0}
  label="26년 7월 학력평가 (가채점)"
  entries={[
    { id: 'r7-prov', label: '26년 7월 학력평가 (가채점)' },
    { id: 'r6-prov', label: '26년 6월 모의평가 (가채점)' },
  ]}
  actionLabel="성적 수정"
  onSelect={(id) => console.log(id)}
  onAction={() => {}}
/>`;

const BULK_RAW_CODE = `{/* GroupStudentManagerClient — 하단 흰색 툴바 */}
<div className="absolute bottom-[40px] left-1/2 -translate-x-1/2 flex items-end gap-[16px] z-20 pointer-events-none">
  <div className="bg-white h-[54px] border border-white/20 rounded-[16px] flex items-center px-[20px] shadow-[0_8px_32px_rgba(0,0,0,0.5)] pointer-events-auto">
    <button className="flex items-center gap-[12px] group/cta px-2 cursor-pointer">
      <img src="/qupid-ai/images/ico-excel.svg" alt="" className="w-[22px] h-[20px]" />
      <span className="text-[#191919] font-semibold text-[16px] tracking-[-0.4px]">성적 일괄 등록</span>
    </button>
    <div className="w-[1px] h-[28px] bg-black/10 ml-[28px] mr-[20px]" />
    <div className="flex items-center gap-[24px]">
      {/* 아이콘 버튼 + hover 툴팁 */}
    </div>
  </div>
</div>`;

const BULK_COMPONENT_CODE = `import { BulkActionToolbar } from '@/app/design/components/BulkActionToolbar';

<BulkActionToolbar
  fixed
  primaryLabel="성적 일괄 등록"
  onPrimaryClick={() => setBulkUploadOpen(true)}
/>`;

function BulkActionToolbarRawDemo() {
  return (
    <div className="relative flex justify-center py-[8px]">
      <div className="bg-white h-[54px] border border-white/20 rounded-[16px] flex items-center px-[20px] shadow-[0_8px_32px_rgba(0,0,0,0.5)]">
        <button type="button" className="flex items-center gap-[12px] group/cta px-2 cursor-pointer">
          <img src="/qupid-ai/images/ico-excel.svg" alt="" width={22} height={20} className="w-[22px] h-[20px] group-hover/cta:scale-130 transition-transform" />
          <span className="text-[#191919] font-semibold text-[16px] tracking-[-0.4px]">성적 일괄 등록</span>
        </button>
        <div className="w-[1px] h-[28px] bg-black/10 ml-[28px] mr-[20px]" />
        <div className="flex items-center gap-[24px]">
          {[
            { Icon: UserPlus, label: '프로필 추가', danger: false },
            { Icon: ArrowRightLeft, label: '선택된 학생 그룹 이동', danger: false },
            { Icon: Trash2, label: '선택된 학생 삭제', danger: true },
          ].map(({ Icon, label, danger }) => (
            <div key={label} className="relative group">
              <button
                type="button"
                className={`text-[#191919] hover:scale-130 active:scale-95 transition-all cursor-pointer ${danger ? 'hover:text-red-500' : 'hover:text-[var(--primary)]'}`}
              >
                <Icon size={22} />
              </button>
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 text-[14px] text-white bg-black rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                {label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/** ScoreActionBar / StickyButton — 리포트 생성 후 4-action 바 */
function StickyMultiActionRawDemo() {
  return (
    <div
      className="BorderShiny w-auto flex items-center justify-between h-[60px] px-[30px] sm:px-[40px] py-0"
      style={{ boxShadow: '0 10px 20px var(--wh30)' }}
    >
      <button type="button" className="flex flex-col sm:flex-row items-center text-[var(--wh100)] font-semibold text-base transition-all duration-200 gap-0.5 sm:gap-1 hover:scale-110 hover:opacity-90 active:scale-95 group [&>*]:transition-colors hover:[&>*]:text-[var(--warning)]">
        <Trash2 size={20} className="group-hover:text-red-300 transition-colors" />
        <span className="hidden sm:inline">성적표 삭제</span>
        <span className="inline sm:hidden text-xs">성적 삭제</span>
      </button>
      <div className="px-2 sm:px-8 flex items-center">
        <div className="h-[22px] w-px bg-[var(--wh30)]" />
      </div>
      <button type="button" className="flex flex-col sm:flex-row items-center text-[var(--wh100)] font-semibold text-base transition-all duration-200 gap-0.5 sm:gap-1 hover:scale-110 hover:opacity-90 active:scale-95">
        <Pencil size={20} />
        <span className="hidden sm:inline">성적표 수정</span>
        <span className="inline sm:hidden text-xs">성적 수정</span>
      </button>
      <div className="px-2 sm:px-8 flex items-center">
        <div className="h-[22px] w-px bg-[var(--wh30)]" />
      </div>
      <button type="button" className="relative flex flex-col sm:flex-row items-center text-[var(--wh100)] font-semibold text-base transition-all duration-200 gap-0.5 sm:gap-1 hover:scale-110 hover:opacity-90 active:scale-95 group">
        <div className="absolute -inset-2 bg-white/10 rounded-lg blur opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <Download size={20} className="relative group-hover:animate-bounce" />
        <span className="hidden sm:inline relative animate-shimmer bg-gradient-to-r from-white via-yellow-200 to-white bg-[length:200%_100%] bg-clip-text">
          결과 PDF 저장
        </span>
        <span className="inline sm:hidden text-xs relative animate-shimmer bg-gradient-to-r from-white via-yellow-200 to-white bg-[length:200%_100%] bg-clip-text">
          PDF 저장
        </span>
      </button>
      <div className="px-2 sm:px-8 flex items-center">
        <div className="h-[22px] w-px bg-[var(--wh30)]" />
      </div>
      <button type="button" className="flex flex-col sm:flex-row items-center text-[var(--wh100)] font-semibold text-base transition-all duration-200 gap-0.5 sm:gap-1 hover:scale-110 hover:opacity-90 active:scale-95 group">
        <Share2 size={20} className="group-hover:animate-pulse" />
        <span className="text-xs sm:text-base">리포트 공유</span>
      </button>
    </div>
  );
}

const STICKY_MULTI_RAW_CODE = `{/* ScoreActionBar — StickyButton + BorderShiny (리포트 생성 후) */}
<div className="fixed bottom-6 left-[286px] right-0 z-[3] pointer-events-auto animate-sticky-slide-up">
  <div className="max-w-[1600px] mx-auto px-[30px] sm:px-[50px] flex justify-center">
    <div
      className="BorderShiny w-auto flex items-center justify-between h-[60px] px-[30px] sm:px-[40px] py-0"
      style={{ boxShadow: '0 10px 20px var(--wh30)' }}
    >
      <StickyAction onClick={onDelete} gap="tight" withGroup danger>
        <Trash2 size={20} className="group-hover:text-red-300 transition-colors" />
        <span className="hidden sm:inline">성적표 삭제</span>
        <span className="inline sm:hidden text-xs">성적 삭제</span>
      </StickyAction>

      <StickyDivider />

      <StickyAction onClick={onEdit} gap="tight">
        <Pencil size={20} />
        <span className="hidden sm:inline">성적표 수정</span>
        <span className="inline sm:hidden text-xs">성적 수정</span>
      </StickyAction>

      <StickyDivider />

      <StickyAction onClick={onSavePDF} gap="tight" withGroup className="relative">
        <div className="absolute -inset-2 bg-white/10 rounded-lg blur opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <Download size={20} className="relative group-hover:animate-bounce" />
        <span className="hidden sm:inline relative animate-shimmer bg-gradient-to-r from-white via-yellow-200 to-white bg-[length:200%_100%] bg-clip-text">
          결과 PDF 저장
        </span>
        <span className="inline sm:hidden text-xs relative animate-shimmer ...">PDF 저장</span>
      </StickyAction>

      <StickyDivider />

      <StickyAction onClick={onShare} gap="tight" withGroup>
        <Share2 size={20} className="group-hover:animate-pulse" />
        <span className="text-xs sm:text-base">리포트 공유</span>
      </StickyAction>
    </div>
  </div>
</div>`;

const STICKY_MULTI_COMPONENT_CODE = `import StickyButton, { StickyAction, StickyDivider } from '@/components/common/StickyButton';
// 또는 가이드 컴포넌트:
import { StickyGradientActionBar } from '@/app/design/components/StickyGradientActionBar';

<StickyGradientActionBar
  fixed
  leftOffset={sidebarOpen ? 286 : 0}
  showReport
/>

<StickyGradientActionBar fixed={false} showReport />`;

const BORDER_CSS = `/* globals.css — BorderShiny (알약 외곽 애니메이션 보더) */
.BorderShiny {
  background: #070213d8;
  position: relative;
  border-radius: 100px;
}

.BorderShiny::after {
  content: "";
  position: absolute;
  top: -2px;
  left: -2px;
  height: calc(100% + 4px);
  width: calc(100% + 4px);
  background: linear-gradient(60deg,
    #ff95e6, #ff5dcc, #a836ff, #2363e1, #1098ad);
  border-radius: 100px;
  z-index: -1;
  animation: animatedgradient 3s ease alternate infinite;
  background-size: 300% 300%;
}

/* globals.css — CTAtypeC (액션 버튼 그라데이션 배경) */
.CTAtypeC {
  background: linear-gradient(60deg,
    #ff95e6, #ff5dcc, #a836ff, #2363e1, #1098ad);
  animation: animatedgradient 10s ease alternate infinite;
  background-size: 300% 300%;
}`;

export default function FloatingCTAGuide() {
  return (
    <div>
      <GuideHeader
        title="CTA · Floating"
        description="CTA · Floating — 화면 하단에 떠 있는 액션 UI. 타입: Gradient · Dark Pill (BorderShiny + 셀렉터 + CTAtypeC), Gradient · Multi Action Bar (BorderShiny + 다중 아이콘), White Toolbar (흰색 툴바 + 아이콘 툴팁)."
        badge="Stable"
        tags={['Floating', 'Sticky', 'Action Bar', 'Gradient']}
      >
        <p className="mt-3 text-[13px] leading-6 max-w-xl" style={{ color: 'var(--bg300)' }}>
          명명 규칙: <code className="text-[12px]">CTA · {'{배치}'} · {'{스타일}'} · {'{변형}'}</code>
        </p>
      </GuideHeader>

      <div className="h-px mb-10" style={{ backgroundColor: 'var(--bg600)' }} />

      <h2 id="gradient-dark-pill" className="scroll-mt-8 text-[18px] font-bold mb-6" style={{ color: 'var(--wh100)' }}>
        CTA · Floating · Gradient · Dark Pill
      </h2>
      <GuideSection
        tabBarBackground="var(--bg800)"
        previewClassName="items-center min-h-[120px]"
        previewOverflowVisible
        title="BorderShiny · CTAtypeC (CSS)"
        description="알약 외곽 보더와 액션 버튼 그라데이션은 globals.css 유틸 클래스입니다. BorderShiny::after 가 z-index:-1 로 뒤에 깔리므로 부모에 overflow:hidden 을 쓰지 마세요."
        preview={
          <div className="flex flex-col items-center gap-[12px]">
            <div
              className="BorderShiny rounded-full px-[24px] py-[10px] text-[14px] text-white"
            >
              BorderShiny 샘플
            </div>
            <div className="relative rounded-full px-[24px] py-[10px] text-[14px] font-semibold text-white border border-white/[0.18] overflow-hidden">
              <div className="CTAtypeC absolute inset-0 rounded-full" />
              <span className="relative z-10">CTAtypeC 샘플</span>
            </div>
          </div>
        }
        code={BORDER_CSS}
      />

      {/* ── Raw Tailwind (실제 화면과 동일) ── */}
      <GuideSection
        tabBarBackground="var(--bg800)"
        previewClassName="items-end min-h-[280px]"
        previewOverflowVisible
        title="Tailwind 그대로 (실제 화면)"
        description="MockExamManagerClient / ScoreAnalysisView 에서 사용하는 마크업 그대로입니다. 컴포넌트 없이 복사·붙여넣기 가능."
        preview={<FloatingCTARawDemo />}
        code={RAW_TAILWIND_CODE}
      />

      {/* ── Component version ── */}
      <GuideSection
        tabBarBackground="var(--bg800)"
        previewClassName="items-end min-h-[280px]"
        previewOverflowVisible
        title="컴포넌트 (FloatingActionCTA)"
        description="동일 UI를 props 기반 컴포넌트로 사용합니다. fixed / leftOffset / entries / onAction 등을 props 로 제어합니다."
        preview={
          <FloatingActionCTA
            fixed={false}
            label="26년 7월 학력평가 (가채점)"
            entries={EXAM_ENTRIES}
            actionLabel="성적 수정"
          />
        }
        code={COMPONENT_CODE}
      />

      {/* ── Label only (no selector) ── */}
      <GuideSection
        tabBarBackground="var(--bg800)"
        previewClassName="items-center min-h-[140px]"
        previewOverflowVisible
        title="Label + Action (셀렉터 없음)"
        description="entries를 비우면 좌측은 정적 텍스트가 되고 화살표가 사라집니다."
        preview={
          <FloatingActionCTA
            fixed={false}
            label="26년 7월 학력평가 (가채점)"
            actionLabel="성적 수정"
          />
        }
        code={`<FloatingActionCTA
  label="26년 7월 학력평가 (가채점)"
  actionLabel="성적 수정"
  onAction={() => {}}
/>`}
      />

      <div className="h-px mb-10" style={{ backgroundColor: 'var(--bg600)' }} />

      <h2 id="gradient-multi" className="scroll-mt-8 text-[18px] font-bold mb-6" style={{ color: 'var(--wh100)' }}>
        CTA · Floating · Gradient · Multi Action Bar
      </h2>

      <GuideSection
        tabBarBackground="var(--bg800)"
        previewClassName="items-center min-h-[100px]"
        previewOverflowVisible
        title="PC — Tailwind 그대로 (ScoreActionBar)"
        description="ProfileProDashboardClient / ScoreActionBar 에서 사용. BorderShiny 알약 + StickyAction + StickyDivider. 사이드바 열림 시 left-[286px], bottom-6."
        preview={
          <div className="w-full min-w-[640px] flex justify-center">
            <StickyMultiActionRawDemo />
          </div>
        }
        code={STICKY_MULTI_RAW_CODE}
      />

      <GuideSection
        tabBarBackground="var(--bg800)"
        previewClassName="items-center min-h-[120px]"
        previewOverflowVisible
        title="Mobile — 축약 라벨"
        description="sm 미만에서 라벨 축약: 성적표 삭제→성적 삭제, 결과 PDF 저장→PDF 저장. 아이콘+텍스트는 flex-col, gap-0.5."
        preview={
          <div className="w-[320px] flex justify-center overflow-x-auto">
            <StickyGradientActionBarInline mobile showReport />
          </div>
        }
        code={`{/* 모바일 라벨 패턴 */}
<span className="hidden sm:inline">성적표 삭제</span>
<span className="inline sm:hidden text-xs">성적 삭제</span>

{/* StickyAction gap */}
gap="tight"  →  gap-0.5 sm:gap-1
gap="normal" →  gap-1 sm:gap-2`}
      />

      <GuideSection
        tabBarBackground="var(--bg800)"
        previewClassName="items-center min-h-[100px]"
        previewOverflowVisible
        title="컴포넌트 (StickyGradientActionBar)"
        description="StickyButton + ScoreActionBar 패턴을 props로 사용. mobile prop으로 가이드에서 모바일 라벨 강제 가능."
        preview={<StickyGradientActionBar fixed={false} showReport />}
        code={STICKY_MULTI_COMPONENT_CODE}
      />

      <div className="h-px mb-10" style={{ backgroundColor: 'var(--bg600)' }} />

      <h2 id="white" className="scroll-mt-8 text-[18px] font-bold mb-6" style={{ color: 'var(--wh100)' }}>
        CTA · Floating · White Toolbar
      </h2>

      <GuideSection
        tabBarBackground="var(--bg800)"
        previewClassName="items-center min-h-[100px]"
        previewOverflowVisible
        title="Tailwind 그대로 (Bulk Action Toolbar)"
        description="GroupStudentManagerClient 하단 흰색 툴바. 엑셀 아이콘 + 주 액션, 구분선, 아이콘 버튼(호버 툴팁)."
        preview={<BulkActionToolbarRawDemo />}
        code={BULK_RAW_CODE}
      />

      <GuideSection
        tabBarBackground="var(--bg800)"
        previewClassName="items-center min-h-[100px]"
        previewOverflowVisible
        title="컴포넌트 (BulkActionToolbar)"
        description="동일 UI를 props 기반으로 사용. iconActions 생략 시 프로필 추가 / 그룹 이동 / 삭제 기본 제공."
        preview={<BulkActionToolbar fixed={false} />}
        code={BULK_COMPONENT_CODE}
      />

      {/* ── Style tokens table ── */}
      <section className="mb-12">
        <h3 className="text-[15px] font-semibold tracking-tight mb-4" style={{ color: 'var(--wh100)' }}>
          Style Tokens
        </h3>
        <div className="rounded-xl border overflow-hidden" style={{ borderColor: 'var(--bg500)' }}>
          <table className="w-full text-sm">
            <thead>
              <tr style={{ backgroundColor: 'var(--bg800)', borderBottom: '1px solid var(--bg500)' }}>
                {['요소', '클래스 / 값', '설명'].map((h) => (
                  <th
                    key={h}
                    className="text-left px-4 py-3 text-[11px] font-semibold uppercase tracking-wider"
                    style={{ color: 'var(--bg300)' }}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody style={{ backgroundColor: 'var(--bg900)' }}>
              {[
                { el: 'CTA · Gradient · Dark Pill', cls: 'BorderShiny rounded-full h-[60px]', desc: '셀렉터 + CTAtypeC 단일 액션' },
                { el: 'CTA · Gradient · Multi Action', cls: 'BorderShiny h-[60px] px-[30px] sm:px-[40px]', desc: 'StickyAction + StickyDivider' },
                { el: 'Multi Action 그림자', cls: 'boxShadow: 0 10px 20px var(--wh30)', desc: 'StickyButton inline style' },
                { el: 'Multi Action 위치', cls: 'fixed bottom-6 left-[286px] right-0 z-[3]', desc: 'animate-sticky-slide-up, 사이드바 폭 반영' },
                { el: 'StickyDivider', cls: 'h-[22px] w-px bg-[var(--wh30)]', desc: '액션 간 구분선, px-2 sm:px-8' },
                { el: 'StickyAction danger', cls: 'hover:[&>*]:text-[var(--warning)]', desc: '삭제 등 — Trash2 group-hover:text-red-300' },
                { el: 'Shimmer 라벨', cls: 'animate-shimmer bg-gradient-to-r from-white via-yellow-200 to-white', desc: 'PDF 저장 · 라인업 보기 강조' },
                { el: '모바일 라벨', cls: 'hidden sm:inline / inline sm:hidden text-xs', desc: 'PC 전체 라벨 · 모바일 축약' },
                { el: '알약 그림자', cls: 'shadow-[0_10px_20px_var(--wh30)]', desc: 'Dark Pill 하단 그림자' },
                { el: '알약 패딩', cls: 'pl-[30px] pr-[8px] gap-[20px]', desc: '좌측 셀렉터 · 우측 버튼 간격' },
                { el: '액션 버튼 배경', cls: 'CTAtypeC absolute inset-0 rounded-full', desc: '그라데이션 애니메이션 배경 레이어' },
                { el: '액션 버튼 보더', cls: 'border border-white/[0.18]', desc: '버튼 외곽 18% 흰색 보더' },
                { el: '액션 버튼 그림자', cls: 'shadow-[0_4px_4px_rgba(0,0,0,0.25)]', desc: '버튼 드롭 섀도우' },
                { el: '드롭다운', cls: 'bg-[#24222f] border border-white/15 rounded-[12px]', desc: '셀렉터 목록 패널' },
                { el: 'fixed wrapper', cls: 'fixed bottom-[40px] right-0 z-30', desc: 'Dark Pill — 사이드바 폭(286px)에 맞춤' },
                { el: 'CTA · White Toolbar', cls: 'bg-white h-[54px] rounded-[16px] border border-white/20', desc: 'shadow-[0_8px_32px_rgba(0,0,0,0.5)]' },
                { el: 'CTA · White 위치', cls: 'absolute bottom-[40px] left-1/2 -translate-x-1/2', desc: '화면 하단 중앙 고정' },
                { el: '주 액션', cls: 'text-[#191919] font-semibold text-[16px]', desc: '엑셀 아이콘 + 라벨' },
                { el: '구분선', cls: 'w-[1px] h-[28px] bg-black/10', desc: '주 액션 · 아이콘 영역 분리' },
                { el: '아이콘 툴팁', cls: 'bg-black text-white text-[14px] rounded', desc: 'group-hover:opacity-100, bottom-full' },
              ].map((row) => (
                <tr key={row.el} className="border-b last:border-0" style={{ borderColor: 'var(--bg700)' }}>
                  <td className="px-4 py-3 text-[13px]" style={{ color: 'var(--wh80)' }}>{row.el}</td>
                  <td className="px-4 py-3 text-[12px] font-mono" style={{ color: 'var(--primary)' }}>{row.cls}</td>
                  <td className="px-4 py-3 text-[13px]" style={{ color: 'var(--bg100)' }}>{row.desc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* ── API Reference ── */}
      <section className="mb-12">
        <h3 className="text-[15px] font-semibold tracking-tight mb-4" style={{ color: 'var(--wh100)' }}>
          API Reference (FloatingActionCTA)
        </h3>
        <div className="rounded-xl border overflow-hidden" style={{ borderColor: 'var(--bg500)' }}>
          <table className="w-full text-sm">
            <thead>
              <tr style={{ backgroundColor: 'var(--bg800)', borderBottom: '1px solid var(--bg500)' }}>
                {['Prop', 'Type', 'Default', 'Description'].map((h) => (
                  <th
                    key={h}
                    className="text-left px-4 py-3 text-[11px] font-semibold uppercase tracking-wider"
                    style={{ color: 'var(--bg300)' }}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody style={{ backgroundColor: 'var(--bg900)' }}>
              {[
                { prop: 'label', type: 'string', def: '—', desc: '좌측 셀렉터 라벨 (entries 있으면 선택값으로 대체)' },
                { prop: 'entries', type: 'FloatingActionEntry[]', def: '—', desc: '드롭다운 옵션. 비우면 정적 텍스트' },
                { prop: 'defaultSelectedId', type: 'string', def: '첫 항목', desc: '초기 선택 id' },
                { prop: 'onSelect', type: '(id: string) => void', def: '—', desc: '회차 선택 콜백' },
                { prop: 'actionLabel', type: 'string', def: '—', desc: '우측 액션 버튼 라벨' },
                { prop: 'onAction', type: '() => void', def: '—', desc: '액션 버튼 클릭 콜백' },
                { prop: 'fixed', type: 'boolean', def: 'true', desc: '뷰포트 우하단 고정 여부' },
                { prop: 'leftOffset', type: 'number', def: '0', desc: 'fixed일 때 좌측 오프셋(px). sidebarOpen ? 286 : 0' },
              ].map((row) => (
                <tr key={row.prop} className="border-b last:border-0" style={{ borderColor: 'var(--bg700)' }}>
                  <td className="px-4 py-3 text-[13px]" style={{ color: 'var(--primary)' }}>{row.prop}</td>
                  <td className="px-4 py-3 text-[12px]" style={{ color: 'var(--info)' }}>{row.type}</td>
                  <td className="px-4 py-3 text-[13px]" style={{ color: 'var(--bg200)' }}>{row.def}</td>
                  <td className="px-4 py-3 text-[13px]" style={{ color: 'var(--bg100)' }}>{row.desc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mb-12">
        <h3 className="text-[15px] font-semibold tracking-tight mb-4" style={{ color: 'var(--wh100)' }}>
          API Reference (StickyGradientActionBar)
        </h3>
        <div className="rounded-xl border overflow-hidden" style={{ borderColor: 'var(--bg500)' }}>
          <table className="w-full text-sm">
            <thead>
              <tr style={{ backgroundColor: 'var(--bg800)', borderBottom: '1px solid var(--bg500)' }}>
                {['Prop', 'Type', 'Default', 'Description'].map((h) => (
                  <th key={h} className="text-left px-4 py-3 text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--bg300)' }}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody style={{ backgroundColor: 'var(--bg900)' }}>
              {[
                { prop: 'showReport', type: 'boolean', def: 'true', desc: 'true — PDF 저장 + 리포트 공유 라벨' },
                { prop: 'mobile', type: 'boolean', def: 'undefined', desc: 'true/false — 라벨 강제. undefined — sm 반응형' },
                { prop: 'fixed', type: 'boolean', def: 'true', desc: 'StickyButton fixed wrapper 사용' },
                { prop: 'leftOffset', type: 'number', def: '0', desc: 'fixed일 때 좌측 오프셋(px). sidebarOpen ? 286 : 0' },
              ].map((row) => (
                <tr key={row.prop} className="border-b last:border-0" style={{ borderColor: 'var(--bg700)' }}>
                  <td className="px-4 py-3 text-[13px]" style={{ color: 'var(--primary)' }}>{row.prop}</td>
                  <td className="px-4 py-3 text-[12px]" style={{ color: 'var(--info)' }}>{row.type}</td>
                  <td className="px-4 py-3 text-[13px]" style={{ color: 'var(--bg200)' }}>{row.def}</td>
                  <td className="px-4 py-3 text-[13px]" style={{ color: 'var(--bg100)' }}>{row.desc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mb-12">
        <h3 className="text-[15px] font-semibold tracking-tight mb-4" style={{ color: 'var(--wh100)' }}>
          API Reference (BulkActionToolbar)
        </h3>
        <div className="rounded-xl border overflow-hidden" style={{ borderColor: 'var(--bg500)' }}>
          <table className="w-full text-sm">
            <thead>
              <tr style={{ backgroundColor: 'var(--bg800)', borderBottom: '1px solid var(--bg500)' }}>
                {['Prop', 'Type', 'Default', 'Description'].map((h) => (
                  <th key={h} className="text-left px-4 py-3 text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--bg300)' }}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody style={{ backgroundColor: 'var(--bg900)' }}>
              {[
                { prop: 'primaryLabel', type: 'string', def: "'성적 일괄 등록'", desc: '주 액션 버튼 라벨' },
                { prop: 'onPrimaryClick', type: '() => void', def: '—', desc: '주 액션 클릭 콜백' },
                { prop: 'iconActions', type: 'BulkActionIconItem[]', def: '프로필/이동/삭제', desc: '우측 아이콘 버튼 목록' },
                { prop: 'fixed', type: 'boolean', def: 'true', desc: '화면 하단 중앙 고정' },
              ].map((row) => (
                <tr key={row.prop} className="border-b last:border-0" style={{ borderColor: 'var(--bg700)' }}>
                  <td className="px-4 py-3 text-[13px]" style={{ color: 'var(--primary)' }}>{row.prop}</td>
                  <td className="px-4 py-3 text-[12px]" style={{ color: 'var(--info)' }}>{row.type}</td>
                  <td className="px-4 py-3 text-[13px]" style={{ color: 'var(--bg200)' }}>{row.def}</td>
                  <td className="px-4 py-3 text-[13px]" style={{ color: 'var(--bg100)' }}>{row.desc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
