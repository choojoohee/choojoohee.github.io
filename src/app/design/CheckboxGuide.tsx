'use client';

import { useState } from 'react';
import { Checkbox } from './components/Checkbox';
import { GuideHeader } from './GuideHeader';
import { GuideSection } from './GuideSectionComponent';

const CODE_IMPORT = `import { Checkbox } from '@/app/design/components/Checkbox';`;

const CODE_BASIC = `const [checked, setChecked] = useState(false);

<Checkbox checked={checked} onChange={setChecked} label="항목 선택" />`;

const CODE_SIZES = `<Checkbox size="sm" checked label="Small — 16px" />
<Checkbox size="md" checked label="Medium — 20px (기본)" />
<Checkbox size="lg" checked label="Large — 24px" />`;

const CODE_STATES = `{/* 미체크 */}
<Checkbox checked={false} label="미체크" />

{/* 체크 */}
<Checkbox checked label="체크" />

{/* 비활성 */}
<Checkbox disabled label="비활성" />
<Checkbox disabled checked label="비활성 (체크됨)" />`;

const DESCRIPTION_ITEMS = [
  { label: '메인리포트', desc: 'AI 분석 결과 및 추천 라인업' },
  { label: '전체 라인업', desc: '모든 전형별 라인업 리스트' },
  { label: '전략 설계', desc: '개인 맞춤 전략 레포트' },
] as const;

const CODE_WITH_DESC = `const [items, setItems] = useState([true, false, false]);

{items.map((checked, i) => (
  <Checkbox
    key={i}
    size="lg"
    checked={checked}
    onChange={(v) => { const next = [...items]; next[i] = v; setItems(next); }}
    label="메인리포트"
    description="AI 분석 결과 및 추천 라인업"
  />
))}`;

const CODE_GROUP = `const [all, setAll] = useState(false);
const [items, setItems] = useState([false, false, false]);

const indeterminate = items.some(Boolean) && !items.every(Boolean);

<Checkbox
  checked={all}
  indeterminate={indeterminate}
  onChange={(v) => { setAll(v); setItems([v, v, v]); }}
  label="전체 선택"
/>
{items.map((v, i) => (
  <Checkbox
    key={i}
    checked={v}
    onChange={(nv) => { const next = [...items]; next[i] = nv; setItems(next); }}
    label={\`항목 \${i + 1}\`}
  />
))}`;

const API_ROWS = [
  { prop: 'checked',       type: 'boolean',                   def: 'false',       desc: '체크 상태' },
  { prop: 'indeterminate', type: 'boolean',                   def: 'false',       desc: '일부 선택 상태 (대시 아이콘). checked보다 우선' },
  { prop: 'onChange',      type: '(checked: boolean) => void', def: '—',          desc: '상태 변경 콜백' },
  { prop: 'size',          type: "'sm' | 'md' | 'lg'",        def: "'md'",        desc: '16 / 20 / 24px' },
  { prop: 'label',         type: 'string',                    def: 'undefined',   desc: '오른쪽 텍스트 라벨' },
  { prop: 'description',   type: 'string',                    def: 'undefined',   desc: '라벨 아래 설명 텍스트' },
  { prop: 'disabled',      type: 'boolean',                   def: 'false',       desc: '비활성 (opacity 50% + pointer-events none)' },
  { prop: 'id',            type: 'string',                    def: 'auto',        desc: 'label htmlFor 연결용 id' },
  { prop: 'className',     type: 'string',                    def: 'undefined',   desc: '루트 label에 추가할 클래스' },
];

// ─── Interactive description demo ─────────────────────────────────────────────
function DescriptionDemo() {
  const [items, setItems] = useState([true, false, false]);

  const setItem = (i: number, v: boolean) => {
    setItems((prev) => {
      const next = [...prev];
      next[i] = v;
      return next;
    });
  };

  return (
    <div className="flex w-full max-w-md flex-col gap-[10px]">
      {DESCRIPTION_ITEMS.map(({ label, desc }, i) => (
        <div
          key={label}
          className="flex items-start gap-[12px] rounded-[10px] px-[14px] py-[12px] transition-colors"
          style={{
            background: 'var(--bg800)',
            border: `1px solid ${items[i] ? 'var(--primary30, rgba(124,92,252,0.3))' : 'var(--wh10)'}`,
          }}
        >
          <Checkbox
            size="lg"
            checked={items[i]}
            onChange={(v) => setItem(i, v)}
            label={label}
            description={desc}
          />
        </div>
      ))}
      <div
        className="flex items-start gap-[12px] rounded-[10px] px-[14px] py-[12px]"
        style={{ background: 'var(--bg800)', border: '1px solid var(--wh10)', opacity: 0.55 }}
      >
        <Checkbox size="lg" disabled label="비활성 (미체크)" description="클릭할 수 없습니다" />
      </div>
      <div
        className="flex items-start gap-[12px] rounded-[10px] px-[14px] py-[12px]"
        style={{ background: 'var(--bg800)', border: '1px solid var(--wh10)', opacity: 0.55 }}
      >
        <Checkbox size="lg" disabled checked label="비활성 (체크됨)" description="클릭할 수 없습니다" />
      </div>
    </div>
  );
}

// ─── Interactive group demo ───────────────────────────────────────────────────
function GroupDemo() {
  const [items, setItems] = useState([true, false, false]);
  const allChecked = items.every(Boolean);
  const indeterminate = items.some(Boolean) && !allChecked;

  const toggle = (i: number, v: boolean) => {
    setItems((prev) => {
      const next = [...prev];
      next[i] = v;
      return next;
    });
  };
  const toggleAll = (v: boolean) => setItems([v, v, v]);

  return (
    <div className="flex w-full max-w-md flex-col gap-[8px]">
      <div
        className="flex items-center gap-[10px] rounded-[10px] px-[14px] py-[10px] transition-colors"
        style={{
          background: 'var(--bg800)',
          border: `1px solid ${allChecked ? 'var(--primary30, rgba(124,92,252,0.3))' : indeterminate ? 'var(--primary20, rgba(124,92,252,0.2))' : 'var(--wh10)'}`,
        }}
      >
        <Checkbox
          checked={allChecked}
          indeterminate={indeterminate}
          onChange={toggleAll}
          label="전체 선택"
        />
      </div>
      {DESCRIPTION_ITEMS.map(({ label, desc }, i) => (
        <div
          key={label}
          className="flex items-start gap-[10px] rounded-[10px] px-[14px] py-[12px] transition-colors"
          style={{
            background: 'var(--bg800)',
            border: `1px solid ${items[i] ? 'var(--primary30, rgba(124,92,252,0.3))' : 'var(--wh10)'}`,
          }}
        >
          <Checkbox
            size="lg"
            checked={items[i]}
            onChange={(v) => toggle(i, v)}
            label={label}
            description={desc}
          />
        </div>
      ))}
    </div>
  );
}

// ─── Guide page ───────────────────────────────────────────────────────────────
export default function CheckboxGuide() {
  const [basic, setBasic] = useState(false);

  return (
    <div>
      <GuideHeader
        title="Checkbox"
        description="선택 상태를 표시하는 체크박스 컴포넌트입니다. 3가지 사이즈, 인디터미네이트 상태, 라벨·설명 조합을 지원합니다. 프로젝트 전반의 체크박스 패턴(PdfSaveModal, MockExamLineupClient)을 통합합니다."
        badge="Stable"
        tags={['Form', 'Selection', 'Indeterminate']}
      >
        <div className="mt-5 overflow-hidden rounded-xl border" style={{ borderColor: 'var(--bg500)', background: 'var(--bg900)' }}>
          <div className="border-b px-4 py-2 text-[11px] font-semibold uppercase tracking-wider" style={{ borderColor: 'var(--bg700)', color: 'var(--bg400)', background: 'var(--bg800)' }}>Import</div>
          <pre className="px-5 py-3 text-[13px]" style={{ color: 'var(--bg100)' }}><code>{CODE_IMPORT}</code></pre>
        </div>
      </GuideHeader>

      <div className="mb-10 h-px" style={{ background: 'var(--bg600)' }} />

      {/* Basic */}
      <GuideSection
        title="Basic"
        description="onChange로 상태를 제어합니다. 체크 시 primary 색상 박스 + 흰색 체크 아이콘."
        preview={
          <div className="flex items-center gap-[24px]">
            <Checkbox checked={basic} onChange={setBasic} label={basic ? '선택됨' : '선택 안 됨'} />
          </div>
        }
        code={CODE_BASIC}
      />

      {/* Sizes */}
      <GuideSection
        title="Sizes"
        description="sm (16px) · md (20px, 기본) · lg (24px). 아이콘 크기도 비례해서 조정됩니다."
        preview={
          <div className="flex flex-col gap-[16px]">
            {(['sm', 'md', 'lg'] as const).map((s) => (
              <div key={s} className="flex items-center gap-[12px]">
                <span className="w-[32px] text-[11px] font-mono" style={{ color: 'var(--bg300)' }}>{s}</span>
                <Checkbox size={s} checked label={`${s === 'sm' ? 'Small — 16px' : s === 'md' ? 'Medium — 20px' : 'Large — 24px'}`} />
              </div>
            ))}
          </div>
        }
        code={CODE_SIZES}
      />

      {/* States */}
      <GuideSection
        title="States"
        description="unchecked · checked · disabled 세 가지 상태."
        preview={
          <div className="flex flex-col gap-[12px]">
            <Checkbox checked={false} label="미체크" />
            <Checkbox checked label="체크" />
            <Checkbox disabled label="비활성" />
            <Checkbox disabled checked label="비활성 (체크됨)" />
          </div>
        }
        code={CODE_STATES}
      />

      {/* With description */}
      <GuideSection
        title="With Description"
        description="description prop으로 라벨 아래 보조 텍스트를 추가합니다. 행 클릭으로 체크 상태를 전환할 수 있습니다."
        preview={<DescriptionDemo />}
        code={CODE_WITH_DESC}
      />

      {/* Group / indeterminate */}
      <GuideSection
        title="Group — Indeterminate"
        description="전체 선택 + 하위 항목 그룹. 일부만 체크 시 상위 체크박스가 indeterminate(—)로 표시됩니다."
        preview={<GroupDemo />}
        code={CODE_GROUP}
      />

      {/* API */}
      <section className="mb-12">
        <h3 className="mb-4 text-[15px] font-semibold tracking-tight" style={{ color: 'var(--wh100)' }}>API Reference</h3>
        <div className="overflow-hidden rounded-xl border" style={{ borderColor: 'var(--bg500)' }}>
          <table className="w-full text-sm">
            <thead>
              <tr style={{ background: 'var(--bg800)', borderBottom: '1px solid var(--bg500)' }}>
                {['Prop', 'Type', 'Default', 'Description'].map((h) => (
                  <th key={h} className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--bg300)' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody style={{ background: 'var(--bg900)' }}>
              {API_ROWS.map((row) => (
                <tr key={row.prop} className="border-b last:border-0" style={{ borderColor: 'var(--bg700)' }}>
                  <td className="px-4 py-3 font-mono text-[13px]" style={{ color: 'var(--primary)' }}>{row.prop}</td>
                  <td className="px-4 py-3 font-mono text-[12px]" style={{ color: 'var(--info)' }}>{row.type}</td>
                  <td className="px-4 py-3 font-mono text-[12px]" style={{ color: 'var(--bg300)' }}>{row.def}</td>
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
