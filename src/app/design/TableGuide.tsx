'use client';

import { useState } from 'react';
import clsx from 'clsx';
import { ScoreTable, SCORE_COLUMNS_G3, SCORE_COLUMNS_G12 } from './components/ScoreTable';
import { RankingTable, type RankingRow, type RankingSortField } from './components/RankingTable';
import {
  TableBasicDemo,
  TableFooterDemo,
  TableActionsDemo,
  TABLE_TSX_SOURCE,
  TABLE_BASIC_CODE,
  TABLE_COMPOSITION,
  TABLE_FOOTER_CODE,
  TABLE_ACTIONS_CODE,
  TABLE_DATA_TABLE_NOTE,
} from './components/TableManualDemos';
import { GuideHeader } from './GuideHeader';
import { GuideSection } from './GuideSectionComponent';

const G3_ROWS = [
  { label: '선택과목', values: ['', '언어와 매체', '기하', '', '화학 I', '생명과학 I', ''] },
  { label: '표준점수', values: ['', '131', '123', '', '57', '64', ''] },
  { label: '백분위', values: ['', '94', '94', '', '73', '86', ''] },
  { label: '등급', values: ['2', '2', '2', '2', '4', '3', ''] },
];

const G12_ROWS = [
  { label: '표준점수', values: ['', '128', '120', '', '62', '60'] },
  { label: '백분위', values: ['', '91', '88', '', '78', '70'] },
  { label: '등급', values: ['2', '2', '3', '2', '3', '4'] },
];

const RANKING_ROWS: RankingRow[] = Array.from({ length: 5 }, (_, i) => ({
  rank: i + 1,
  number: '001',
  name: '이정우',
  koreanHistory: '등1',
  korean: { std: 134, pct: 96, grade: 1 },
  math: { std: 139, pct: 100, grade: 1 },
  english: '등2',
  inquiry1: { std: 67, pct: 97, grade: 1 },
  inquiry2: { std: 69, pct: 97, grade: 1 },
  total: 409,
}));

function fmtRowRaw(std?: number | null, pct?: number | null, grade?: number | null) {
  if (std == null && pct == null && grade == null) return <span className="text-white/15">—</span>;
  return (
    <span className="text-[14px] leading-[18px]">
      {std != null && <><span className="text-white/50">표 </span><span className="font-semibold text-white">{std}</span> </>}
      {pct != null && <><span className="text-white/50">백 </span><span className="font-semibold text-white">{pct}</span> </>}
      {grade != null && <><span className="text-white/50">등 </span><span className="font-semibold text-white">{grade}</span></>}
    </span>
  );
}

/** ProfileDashboardHomeClient / GroupScoresClient 와 동일 Tailwind 마크업 */
function RankingTableRawDemo() {
  const [rankSort, setRankSort] = useState<RankingSortField>('rank');

  return (
    <div className="w-full rounded-[16px] border border-black p-[2px]">
      <div className="bg-black rounded-t-[14px] flex items-center justify-between px-[20px] pt-[12px] pb-[16px]">
        <span className="text-[20px] text-white font-normal leading-[28px] tracking-[-0.5px]">백분위 합 기준 개인 순위</span>
        <div className="flex items-center bg-white/10 border border-white/20 rounded-[8px] h-[32px] px-[6px] py-[4px] gap-[6px]">
          {(['rank', 'index', 'name'] as const).map((field, i) => (
            <div key={field} className="flex items-center gap-[6px]">
              {i > 0 && <div className="w-[1px] h-[14px] bg-white/15" />}
              <button
                type="button"
                onClick={() => setRankSort(field)}
                className={clsx(
                  'px-[4px] py-[2px] rounded-[4px] text-[16px] leading-[18px] tracking-[-0.4px] transition-all',
                  rankSort === field ? 'bg-white/90 text-[#191919] font-bold' : 'text-white/40 hover:text-white/60',
                )}
              >
                {field === 'rank' ? '순위' : field === 'index' ? '번호' : '이름'}
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center bg-[#111] py-[16px] border-b border-black">
        <div className="flex gap-[16px] px-[20px]">
          <span className="w-[52px] text-[14px] text-white/60 leading-[18px] tracking-[-0.35px]">순위</span>
          <span className="w-[52px] text-[14px] text-white/60 leading-[18px] tracking-[-0.35px]">번호</span>
          <span className="w-[65px] text-[14px] text-white/60 leading-[18px] tracking-[-0.35px]">이름</span>
        </div>
        <div className="flex-1 flex items-center justify-between px-[20px]">
          {['한국사', '국어', '수학', '영어', '탐구1', '탐구2', '백분위 합계'].map((h) => (
            <span
              key={h}
              className={clsx(
                'text-[14px] text-white/60 leading-[18px] tracking-[-0.35px]',
                h === '한국사' || h === '영어' ? 'w-[36px]' : h === '백분위 합계' ? 'w-[48px]' : 'w-[110px]',
              )}
            >
              {h}
            </span>
          ))}
        </div>
      </div>

      {RANKING_ROWS.map((row, idx) => {
        const isLast = idx === RANKING_ROWS.length - 1;
        return (
          <div
            key={idx}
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
              <span className="w-[36px] text-[14px] text-white">{row.koreanHistory}</span>
              <span className="w-[110px]">{fmtRowRaw(row.korean?.std, row.korean?.pct, row.korean?.grade)}</span>
              <span className="w-[110px]">{fmtRowRaw(row.math?.std, row.math?.pct, row.math?.grade)}</span>
              <span className="w-[36px] text-[14px] text-white">{row.english}</span>
              <span className="w-[110px]">{fmtRowRaw(row.inquiry1?.std, row.inquiry1?.pct, row.inquiry1?.grade)}</span>
              <span className="w-[110px]">{fmtRowRaw(row.inquiry2?.std, row.inquiry2?.pct, row.inquiry2?.grade)}</span>
              <span className="w-[48px] text-[14px] text-white font-semibold text-center">{row.total}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

const RANKING_COMPONENT_CODE = `import { RankingTable } from '@/app/design/components/RankingTable';

<RankingTable
  title="백분위 합 기준 개인 순위"
  indexLabel="번호"
  totalLabel="백분위 합계"
  rows={[
    {
      rank: 1, number: '001', name: '이정우',
      koreanHistory: '등1',
      korean: { std: 134, pct: 96, grade: 1 },
      math: { std: 139, pct: 100, grade: 1 },
      english: '등2',
      inquiry1: { std: 67, pct: 97, grade: 1 },
      inquiry2: { std: 69, pct: 97, grade: 1 },
      total: 409,
    },
  ]}
/>`;

const RANKING_RAW_CODE = `{/* ProfileDashboardHomeClient / GroupScoresClient 와 동일 */}
<div className="w-full rounded-[16px] border border-black p-[2px]">
  {/* Title + Sort toggle */}
  <div className="bg-black rounded-t-[14px] flex items-center justify-between px-[20px] pt-[12px] pb-[16px]">
    <span className="text-[20px] text-white font-normal leading-[28px] tracking-[-0.5px]">
      백분위 합 기준 개인 순위
    </span>
    <div className="flex items-center bg-white/10 border border-white/20 rounded-[8px] h-[32px] px-[6px] py-[4px] gap-[6px]">
      {/* 순위 / 번호 / 이름 토글 */}
    </div>
  </div>

  {/* Column headers — bg-[#111] py-[16px] border-b border-black */}
  {/* Data rows — hover:bg-white/10, 표/백/등 셀 포맷 */}
</div>`;

export default function TableGuide() {
  return (
    <div>
      <GuideHeader
        title="Table"
        description="두 가지 방식을 제공합니다. Composable Table — @/app/design/components/table 프리미티브를 직접 조합. Domain Table — 성적표(ScoreTable) · 순위표(RankingTable)."
        badge="Stable"
        tags={['Data', 'Composable', 'Domain']}
      >
        <div
          className="mt-5 rounded-xl overflow-hidden border"
          style={{ borderColor: 'var(--bg500)', backgroundColor: 'var(--bg900)' }}
        >
          <div
            className="px-4 py-2 border-b text-[11px] font-semibold uppercase tracking-wider"
            style={{ borderColor: 'var(--bg700)', color: 'var(--bg400)', backgroundColor: 'var(--bg800)' }}
          >
            Import — Composable
          </div>
          <pre className="px-5 py-3 text-[13px]" style={{ color: 'var(--bg100)' }}>
            <code>{`import {
  Table, TableBody, TableCaption, TableCell,
  TableFooter, TableHead, TableHeader, TableRow,
} from '@/app/design/components/table';`}</code>
          </pre>
        </div>
        <div
          className="mt-3 rounded-xl overflow-hidden border"
          style={{ borderColor: 'var(--bg500)', backgroundColor: 'var(--bg900)' }}
        >
          <div
            className="px-4 py-2 border-b text-[11px] font-semibold uppercase tracking-wider"
            style={{ borderColor: 'var(--bg700)', color: 'var(--bg400)', backgroundColor: 'var(--bg800)' }}
          >
            Import — Domain
          </div>
          <pre className="px-5 py-3 text-[13px]" style={{ color: 'var(--bg100)' }}>
            <code>{`import { ScoreTable, SCORE_COLUMNS_G3 } from '@/app/design/components/ScoreTable';
import { RankingTable } from '@/app/design/components/RankingTable';`}</code>
          </pre>
        </div>
      </GuideHeader>

      <div className="h-px mb-10" style={{ backgroundColor: 'var(--bg600)' }} />

      <h2 className="text-[20px] font-bold mb-2" style={{ color: 'var(--wh100)' }}>Composable Table — Manual</h2>
      <p className="text-[14px] leading-6 mb-6 max-w-xl" style={{ color: 'var(--bg200)' }}>
        shadcn/ui Table 패턴입니다. 아래 파일을 프로젝트에 복사한 뒤 Table · TableHeader · TableBody 등을 직접 조합합니다.
      </p>

      <GuideSection
        tabBarBackground="var(--bg800)"
        previewClassName="items-stretch min-h-[200px]"
        title="Manual — app/design/components/table.tsx"
        description="Copy and paste the following code into your project. Import path: @/app/design/components/table"
        preview={
          <p className="text-sm" style={{ color: 'var(--bg300)' }}>
            Code 탭의 소스를 <code className="text-[13px]">src/app/design/components/table.tsx</code> 에 붙여넣으세요. (이미 추가됨)
          </p>
        }
        code={TABLE_TSX_SOURCE}
      />

      <GuideSection
        tabBarBackground="var(--bg800)"
        previewClassName="items-stretch min-h-[220px]"
        title="Usage — Basic"
        description="TableCaption + TableHeader + TableBody 조합."
        preview={<TableBasicDemo />}
        code={TABLE_BASIC_CODE}
      />

      <GuideSection
        tabBarBackground="var(--bg800)"
        previewClassName="items-start min-h-[80px]"
        title="Composition"
        description="Table을 구성하는 컴포넌트 트리입니다."
        preview={
          <pre className="text-[13px] leading-relaxed whitespace-pre font-mono" style={{ color: 'var(--bg100)' }}>
            {TABLE_COMPOSITION}
          </pre>
        }
        code={TABLE_COMPOSITION}
      />

      <GuideSection
        tabBarBackground="var(--bg800)"
        previewClassName="items-stretch min-h-[240px]"
        title="Example — Footer"
        description="TableFooter 로 합계 행을 추가합니다."
        preview={<TableFooterDemo />}
        code={TABLE_FOOTER_CODE}
      />

      <GuideSection
        tabBarBackground="var(--bg800)"
        previewClassName="items-stretch min-h-[200px]"
        title="Example — Actions"
        description="행마다 액션 버튼을 넣을 수 있습니다. DropdownMenu(shadcn) 또는 FilterDropdown 과 조합 가능."
        preview={<TableActionsDemo />}
        code={TABLE_ACTIONS_CODE}
      />

      <GuideSection
        tabBarBackground="var(--bg800)"
        previewClassName="items-start min-h-[80px]"
        title="Data Table — @tanstack/react-table"
        description="정렬·필터·페이지네이션이 필요하면 @tanstack/react-table 과 flexRender 로 Table 프리미티브를 감쌉니다. (프로젝트에 이미 설치됨)"
        preview={
          <p className="text-sm leading-6 max-w-md" style={{ color: 'var(--bg300)' }}>
            useReactTable + getCoreRowModel 패턴으로 columns/data 를 정의하고, TableHeader/TableBody 안에서 flexRender 로 셀을 렌더합니다.
          </p>
        }
        code={TABLE_DATA_TABLE_NOTE}
      />

      <div className="h-px mb-10" style={{ backgroundColor: 'var(--bg600)' }} />

      <h2 className="text-[20px] font-bold mb-6" style={{ color: 'var(--wh100)' }}>ScoreTable — 개인 성적표</h2>

      {/* 가채점 (환산 표기) — G3 */}
      <GuideSection
        tabBarBackground="var(--bg800)"
        previewClassName="items-stretch min-h-[280px]"
        title="가채점 · 환산 표기 (고3/N수)"
        description="scoreType='mock'이면 빨강 '가' 뱃지, converted로 '가채점 → 환산 표기' 안내를 노출합니다."
        preview={
          <div className="w-full">
            <ScoreTable
              examLabel="26년 7월 학력평가"
              scoreType="mock"
              converted
              updatedAt="26.05.15 13:38"
              columns={SCORE_COLUMNS_G3}
              rows={G3_ROWS}
            />
          </div>
        }
        code={`<ScoreTable
  examLabel="26년 7월 학력평가"
  scoreType="mock"
  converted
  updatedAt="26.05.15 13:38"
  columns={SCORE_COLUMNS_G3}
  rows={[
    { label: '선택과목', values: ['', '언어와 매체', '기하', '', '화학 I', '생명과학 I', ''] },
    { label: '표준점수', values: ['', '131', '123', '', '57', '64', ''] },
    { label: '백분위', values: ['', '94', '94', '', '73', '86', ''] },
    { label: '등급', values: ['2', '2', '2', '2', '4', '3', ''] },
  ]}
/>`}
      />

      {/* 실채점 — G3 */}
      <GuideSection
        tabBarBackground="var(--bg800)"
        previewClassName="items-stretch min-h-[280px]"
        title="실채점 (고3/N수)"
        description="scoreType='real'이면 초록 '실' 뱃지가 표시되고 환산 안내는 숨깁니다."
        preview={
          <div className="w-full">
            <ScoreTable
              examLabel="26년 5월 학력평가"
              scoreType="real"
              updatedAt="26.05.15 13:38"
              columns={SCORE_COLUMNS_G3}
              rows={G3_ROWS}
            />
          </div>
        }
        code={`<ScoreTable
  examLabel="26년 5월 학력평가"
  scoreType="real"
  updatedAt="26.05.15 13:38"
  columns={SCORE_COLUMNS_G3}
  rows={rows}
/>`}
      />

      {/* G1/G2 */}
      <GuideSection
        tabBarBackground="var(--bg800)"
        previewClassName="items-stretch min-h-[240px]"
        title="고1/고2 학력평가 (통합사회·통합과학)"
        description="저학년 버킷은 컬럼이 통합사회/통합과학으로 바뀌고 선택과목 행이 없습니다."
        preview={
          <div className="w-full">
            <ScoreTable
              examLabel="26년 3월 학력평가"
              scoreType="real"
              updatedAt="26.03.28 09:10"
              columns={SCORE_COLUMNS_G12}
              rows={G12_ROWS}
            />
          </div>
        }
        code={`<ScoreTable
  examLabel="26년 3월 학력평가"
  scoreType="real"
  updatedAt="26.03.28 09:10"
  columns={SCORE_COLUMNS_G12}
  rows={[
    { label: '표준점수', values: ['', '128', '120', '', '62', '60'] },
    { label: '백분위', values: ['', '91', '88', '', '78', '70'] },
    { label: '등급', values: ['2', '2', '3', '2', '3', '4'] },
  ]}
/>`}
      />

      <div className="h-px mb-10" style={{ backgroundColor: 'var(--bg600)' }} />

      <h2 className="text-[20px] font-bold mb-6" style={{ color: 'var(--wh100)' }}>RankingTable — 개인/그룹 순위</h2>

      {/* Ranking — Raw Tailwind */}
      <GuideSection
        tabBarBackground="var(--bg800)"
        previewClassName="items-stretch min-h-[360px]"
        title="Tailwind 그대로 (백분위 합 기준 개인 순위)"
        description="ProfileDashboardHomeClient / GroupScoresClient 에서 사용하는 순위표 마크업 그대로입니다. 우측 상단 순위·번호·이름 정렬 토글, 셀은 표/백/등 포맷."
        preview={<RankingTableRawDemo />}
        code={RANKING_RAW_CODE}
      />

      {/* Ranking — Component */}
      <GuideSection
        tabBarBackground="var(--bg800)"
        previewClassName="items-stretch min-h-[360px]"
        title="컴포넌트 (RankingTable)"
        description="동일 UI를 props 기반 컴포넌트로 사용합니다. GroupScoresClient 에서는 indexLabel='학번', totalLabel='표준합계' 로 바꿔 씁니다."
        preview={
          <RankingTable
            title="백분위 합 기준 개인 순위"
            indexLabel="번호"
            totalLabel="백분위 합계"
            rows={RANKING_ROWS}
          />
        }
        code={RANKING_COMPONENT_CODE}
      />

      {/* Group scores variant */}
      <GuideSection
        tabBarBackground="var(--bg800)"
        previewClassName="items-stretch min-h-[360px]"
        title="회차별 그룹 성적 (GroupScoresClient)"
        description="indexLabel='학번', totalLabel='표준합계' 변형입니다."
        preview={
          <RankingTable
            title="회차별 그룹 성적"
            indexLabel="학번"
            totalLabel="표준합계"
            rows={RANKING_ROWS}
          />
        }
        code={`<RankingTable
  title="회차별 그룹 성적"
  indexLabel="학번"
  totalLabel="표준합계"
  rows={rows}
/>`}
      />

      <section className="mb-12">
        <h3 className="text-[15px] font-semibold tracking-tight mb-4" style={{ color: 'var(--wh100)' }}>
          API Reference — ScoreTable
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
                { prop: 'examLabel', type: 'string', def: '—', desc: '헤더 시험명' },
                { prop: 'scoreType', type: "'real' | 'mock'", def: '—', desc: "초록 '실' / 빨강 '가' 뱃지" },
                { prop: 'updatedAt', type: 'string', def: '—', desc: '최근 등록 일시 우측 텍스트' },
                { prop: 'converted', type: 'boolean', def: 'false', desc: "'가채점 → 환산 표기' 안내 노출" },
                { prop: 'columns', type: 'readonly string[]', def: '—', desc: '첫 컬럼은 영역(행 라벨). 프리셋 제공' },
                { prop: 'rows', type: 'ScoreTableRow[]', def: '—', desc: '{ label, values[] } 배열' },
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
          API Reference — RankingTable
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
                { prop: 'title', type: 'string', def: '—', desc: '헤더 타이틀 (예: 백분위 합 기준 개인 순위)' },
                { prop: 'rows', type: 'RankingRow[]', def: '—', desc: '순위 데이터 배열' },
                { prop: 'indexLabel', type: "'번호' | '학번'", def: "'번호'", desc: '두 번째 컬럼 라벨' },
                { prop: 'totalLabel', type: "'백분위 합계' | '표준합계'", def: "'백분위 합계'", desc: '마지막 합계 컬럼 라벨' },
                { prop: 'sortField', type: "'rank' | 'index' | 'name'", def: '내부 state', desc: '정렬 토글 controlled value' },
                { prop: 'onSortChange', type: '(field) => void', def: '—', desc: '정렬 변경 콜백' },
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
