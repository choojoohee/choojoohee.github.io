'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import clsx from 'clsx';
import { FilterDropdown, SimpleFilterDropdown } from './components/FilterDropdown';
import { GuideHeader } from './GuideHeader';
import { GuideSection } from './GuideSectionComponent';

const MOCK_GROUPS = [
  { id: 'g1', label: '3학년 5반', count: 2 },
  { id: 'g2', label: '3학년 3반', count: 8 },
  { id: 'g3', label: '학습 효율 극대화', count: 5 },
  { id: 'g4', label: '스카이대 목표반', count: 3 },
  { id: 'g5', label: '2학년 1반', count: 3 },
  { id: 'g6', label: '뇌섹남녀 집합소', count: 2 },
  { id: 'g7', label: '백점맨 양성소', count: 1 },
  { id: 'g8', label: '야망만땅 크루', count: 0 },
];

const GRADE_ITEMS = [
  { id: 'all', label: '전체학년' },
  { id: 'g3_n', label: '고3·N수' },
  { id: 'g2', label: '고2' },
  { id: 'g1', label: '고1' },
];

/** GroupStudentManagerClient 와 동일 Tailwind 마크업 */
function GroupDropdownRawDemo() {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState('all');
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const activeGroup = MOCK_GROUPS.find((g) => g.id === selected);
  const totalCount = MOCK_GROUPS.reduce((s, g) => s + g.count, 0);

  return (
    <div className="relative" ref={ref}>
      <div
        role="button"
        tabIndex={0}
        onClick={() => setOpen((v) => !v)}
        onKeyDown={(e) => e.key === 'Enter' && setOpen((v) => !v)}
        className="bg-white/10 border border-white/20 h-[32px] rounded-[8px] flex items-center justify-between pl-[16px] pr-[4px] w-[220px] cursor-pointer hover:bg-white/15 transition-colors"
      >
        <div className="flex items-center gap-[8px] min-w-0">
          <span className="text-white font-bold text-[16px] tracking-[-0.4px] truncate max-w-[140px]">
            {activeGroup ? activeGroup.label : '전체 그룹'}
          </span>
          <span className="text-white/30 text-[14px] shrink-0">
            {activeGroup ? activeGroup.count : totalCount}
          </span>
        </div>
        <ChevronDown size={20} className={clsx('text-white/70 shrink-0 transition-transform', open && 'rotate-180')} />
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -4, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.98 }}
            transition={{ duration: 0.15, ease: 'easeOut' }}
            className="absolute top-full left-0 mt-2 w-[240px] bg-[#191919] border border-white/15 rounded-[12px] shadow-2xl z-30 py-2 max-h-[300px] overflow-y-auto scrollbar-hide"
          >
            <button
              type="button"
              onClick={() => { setSelected('all'); setOpen(false); }}
              className={clsx(
                'w-full text-left px-4 py-2.5 hover:bg-white/5 transition-colors text-[15px]',
                selected === 'all' ? 'text-[var(--primary100)] font-semibold' : 'text-white/80',
              )}
            >
              전체 그룹
            </button>
            <div className="h-[1px] w-full bg-white/5 my-1" />
            {MOCK_GROUPS.map((g) => (
              <button
                key={g.id}
                type="button"
                onClick={() => { setSelected(g.id); setOpen(false); }}
                className={clsx(
                  'w-full flex items-center justify-between px-4 py-2.5 hover:bg-white/5 transition-colors text-[15px]',
                  selected === g.id ? 'text-[var(--primary100)] font-semibold' : 'text-white/80',
                )}
              >
                <span className="truncate pr-3">{g.label}</span>
                <span className="text-white/30 text-xs shrink-0">{g.count}</span>
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function DropdownGuideDemo() {
  const [group, setGroup] = useState('all');
  const [grade, setGrade] = useState('all');

  return (
    <div className="flex items-center gap-[8px]">
      <FilterDropdown
        value={group}
        onChange={setGroup}
        pinnedItem={{ id: 'all', label: '전체 그룹', count: 24 }}
        items={MOCK_GROUPS}
      />
      <SimpleFilterDropdown value={grade} onChange={setGrade} items={GRADE_ITEMS} />
    </div>
  );
}

const RAW_CODE = `{/* GroupStudentManagerClient — 그룹 필터 */}
<div className="relative" ref={dropdownRef}>
  <div
    onClick={() => setIsGroupDropdownOpen(!isGroupDropdownOpen)}
    className="bg-white/10 border border-white/20 h-[32px] rounded-[8px] flex items-center justify-between pl-[16px] pr-[4px] w-[220px] cursor-pointer hover:bg-white/15 transition-colors"
  >
    <div className="flex items-center gap-[8px] min-w-0">
      <span className="text-white font-bold text-[16px] tracking-[-0.4px] truncate">
        {activeGroup ? activeGroup.name : '전체 그룹'}
      </span>
      <span className="text-white/30 text-[14px] shrink-0">{count}</span>
    </div>
    <ChevronDown size={20} className="text-white/70 shrink-0" />
  </div>

  <AnimatePresence>
    {isGroupDropdownOpen && (
      <motion.div className="absolute top-full left-0 mt-2 w-[240px] bg-[#191919] border border-white/15 rounded-[12px] shadow-2xl z-30 py-2 max-h-[300px] overflow-y-auto scrollbar-hide">
        <button className="w-full text-left px-4 py-2.5 hover:bg-white/5 text-[15px]">전체 그룹</button>
        <div className="h-[1px] w-full bg-white/5 my-1" />
        {/* groups.map → label + count */}
      </motion.div>
    )}
  </AnimatePresence>
</div>`;

const COMPONENT_CODE = `import { FilterDropdown, SimpleFilterDropdown } from '@/app/design/components/FilterDropdown';

<FilterDropdown
  value={selectedGroupNo}
  onChange={setSelectedGroupNo}
  pinnedItem={{ id: 'all', label: '전체 그룹', count: 24 }}
  items={groups.map(g => ({ id: g.group_no, label: g.name, count: g.profiles.length }))}
/>

<SimpleFilterDropdown
  value={selectedGradeFilter}
  onChange={setSelectedGradeFilter}
  items={[
    { id: 'all', label: '전체학년' },
    { id: 'g3_n', label: '고3·N수' },
    { id: 'g2', label: '고2' },
    { id: 'g1', label: '고1' },
  ]}
/>`;

const SHADCN_REFERENCE = `/* 참고: Radix/shadcn DropdownMenu 패턴 (프로젝트 미설치)
   npx shadcn@latest add dropdown-menu

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

<DropdownMenu>
  <DropdownMenuTrigger asChild>
    <Button variant="outline">Open</Button>
  </DropdownMenuTrigger>
  <DropdownMenuContent className="w-40" align="start">
    <DropdownMenuGroup>
      <DropdownMenuLabel>My Account</DropdownMenuLabel>
      <DropdownMenuItem>Profile</DropdownMenuItem>
      <DropdownMenuItem>Billing</DropdownMenuItem>
    </DropdownMenuGroup>
    <DropdownMenuSeparator />
    <DropdownMenuGroup>
      <DropdownMenuItem>Team</DropdownMenuItem>
    </DropdownMenuGroup>
  </DropdownMenuContent>
</DropdownMenu>

— QupidAI 실제 UI는 위 Radix 패턴 대신 FilterDropdown(Tailwind + framer-motion) 사용`;

export default function DropdownGuide() {
  return (
    <div>
      <GuideHeader
        title="Dropdown"
        description="필터·선택용 드롭다운입니다. 트리거는 `bg-white/10 border border-white/20 h-[32px] rounded-[8px]`, 패널은 `bg-[#191919] border border-white/15 rounded-[12px]` 입니다. 그룹 필터는 카운트 + pinnedItem(전체), 학년 필터는 SimpleFilterDropdown 으로 분리합니다."
        badge="Stable"
        tags={['Filter', 'Selection', 'Overlay']}
      >
        <div
          className="mt-5 rounded-xl overflow-hidden border"
          style={{ borderColor: 'var(--bg500)', backgroundColor: 'var(--bg900)' }}
        >
          <div
            className="px-4 py-2 border-b text-[11px] font-semibold uppercase tracking-wider"
            style={{ borderColor: 'var(--bg700)', color: 'var(--bg400)', backgroundColor: 'var(--bg800)' }}
          >
            Import
          </div>
          <pre className="px-5 py-3 text-[13px]" style={{ color: 'var(--bg100)' }}>
            <code>{`import { FilterDropdown, SimpleFilterDropdown } from '@/app/design/components/FilterDropdown';`}</code>
          </pre>
        </div>
      </GuideHeader>

      <div className="h-px mb-10" style={{ backgroundColor: 'var(--bg600)' }} />

      <GuideSection
        tabBarBackground="var(--bg800)"
        previewClassName="items-start min-h-[360px]"
        previewOverflowVisible
        title="Tailwind 그대로 (그룹 필터)"
        description="GroupStudentManagerClient 에서 사용하는 그룹 선택 드롭다운 마크업 그대로입니다."
        preview={<GroupDropdownRawDemo />}
        code={RAW_CODE}
      />

      <GuideSection
        tabBarBackground="var(--bg800)"
        previewClassName="items-start min-h-[360px]"
        previewOverflowVisible
        title="컴포넌트 (FilterDropdown + SimpleFilterDropdown)"
        description="그룹 필터 + 학년 필터 조합. 외부 클릭 시 닫힘, 선택 항목은 primary100 강조."
        preview={<DropdownGuideDemo />}
        code={COMPONENT_CODE}
      />

      <GuideSection
        tabBarBackground="var(--bg800)"
        previewClassName="items-start min-h-[120px]"
        title="참고: shadcn / Radix DropdownMenu"
        description="범용 메뉴·액션 드롭다운은 Radix DropdownMenu(shadcn) 패턴을 참고할 수 있습니다. QupidAI 필터 UI는 위 FilterDropdown 을 사용합니다."
        preview={
          <p className="max-w-md text-sm leading-6" style={{ color: 'var(--bg300)' }}>
            Radix UI는 현재 프로젝트에 미설치 상태입니다. Code 탭의 shadcn 예시는 구조 참고용입니다.
          </p>
        }
        code={SHADCN_REFERENCE}
      />

      <section className="mb-12">
        <h3 className="text-[15px] font-semibold tracking-tight mb-4" style={{ color: 'var(--wh100)' }}>
          Style Tokens
        </h3>
        <div className="rounded-xl border overflow-hidden" style={{ borderColor: 'var(--bg500)' }}>
          <table className="w-full text-sm">
            <thead>
              <tr style={{ backgroundColor: 'var(--bg800)', borderBottom: '1px solid var(--bg500)' }}>
                {['요소', '클래스', '설명'].map((h) => (
                  <th key={h} className="text-left px-4 py-3 text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--bg300)' }}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody style={{ backgroundColor: 'var(--bg900)' }}>
              {[
                { el: '트리거', cls: 'bg-white/10 border border-white/20 h-[32px] rounded-[8px]', desc: 'hover:bg-white/15' },
                { el: '트리거 라벨', cls: 'text-white font-bold text-[16px] tracking-[-0.4px]', desc: '선택값 표시' },
                { el: '트리거 카운트', cls: 'text-white/30 text-[14px]', desc: '우측 인원 수' },
                { el: '패널 (그룹)', cls: 'bg-[#191919] border border-white/15 rounded-[12px] shadow-2xl', desc: 'w-[240px], max-h-[300px]' },
                { el: '패널 (학년)', cls: 'bg-[#1a1a1a] border border-white/15 rounded-[8px]', desc: 'min-w-[140px]' },
                { el: '항목 (선택)', cls: 'text-[var(--primary100)] font-semibold', desc: '현재 선택' },
                { el: '항목 (기본)', cls: 'text-white/80 hover:bg-white/5', desc: 'px-4 py-2.5 text-[15px]' },
                { el: '구분선', cls: 'h-[1px] bg-white/5 my-1', desc: 'pinnedItem 아래' },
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

      <section className="mb-12">
        <h3 className="text-[15px] font-semibold tracking-tight mb-4" style={{ color: 'var(--wh100)' }}>
          API Reference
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
                { prop: 'value', type: 'string', def: '—', desc: '현재 선택 id' },
                { prop: 'onChange', type: '(id: string) => void', def: '—', desc: '선택 변경 콜백' },
                { prop: 'items', type: 'FilterDropdownItem[]', def: '—', desc: '{ id, label, count? } 목록' },
                { prop: 'pinnedItem', type: 'FilterDropdownItem', def: '—', desc: '상단 고정 (전체 그룹). 구분선으로 분리' },
                { prop: 'width', type: 'number', def: '220', desc: '트리거 너비(px)' },
                { prop: 'panelWidth', type: 'number', def: '240', desc: '패널 너비(px)' },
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
