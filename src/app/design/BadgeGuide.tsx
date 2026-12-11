'use client';

import { Badge } from './components/Badge';
import { GuideHeader } from './GuideHeader';
import { GuideSection } from './GuideSectionComponent';

// ─── Code snippets ────────────────────────────────────────────────────────────
const CODE_IMPORT = `import { Badge } from '@/app/design/components/Badge';`;

const CODE_VARIANTS = `{/* Error (기본) */}
<Badge count={1} variant="error" />
<Badge count={68} variant="error" />
<Badge dot variant="error" />

{/* Success */}
<Badge count={1} variant="success" />
<Badge count={13} variant="success" />
<Badge dot variant="success" />

{/* Neutral */}
<Badge count={1} variant="neutral" />
<Badge count={13} variant="neutral" />
<Badge dot variant="neutral" />`;

const CODE_SIZES = `{/* default */}
<Badge count={13} variant="success" />

{/* lg */}
<Badge count={13} variant="success" size="lg" />`;

const CODE_MAX = `<Badge count={999} max={99} variant="error" />
{/* → "99+" 표시 */}`;

const CODE_USAGE = `{/* 아이콘·버튼에 겹쳐서 사용 */}
<div className="relative inline-flex">
  <BellIcon />
  <Badge
    count={3}
    variant="error"
    className="absolute -top-1 -right-1"
  />
</div>`;

// ─── Preview helpers ──────────────────────────────────────────────────────────
const API_ROWS = [
  { prop: 'count',   type: 'number',                               def: 'undefined', desc: '표시할 숫자. undefined면 렌더하지 않음' },
  { prop: 'dot',     type: 'boolean',                              def: 'false',     desc: '숫자 대신 점으로만 표시' },
  { prop: 'variant', type: "'error' | 'success' | 'neutral'",      def: "'error'",   desc: '색상 테마' },
  { prop: 'size',    type: "'default' | 'lg'",                     def: "'default'", desc: "기본 h-24px / lg h-40px" },
  { prop: 'max',     type: 'number',                               def: 'undefined', desc: 'count > max 이면 "max+" 로 클리핑' },
  { prop: 'className', type: 'string',                             def: 'undefined', desc: '추가 Tailwind 클래스 병합' },
];

export default function BadgeGuide() {
  return (
    <div>
      {/* Header */}
      <GuideHeader
        title="Badge"
        description="숫자·점으로 알림 수 또는 상태를 나타내는 뱃지 컴포넌트입니다. error / success / neutral 세 가지 variant와 default / lg 두 가지 사이즈를 제공합니다."
        badge="Stable"
        tags={['Indicator', 'Status', 'Overlay']}
      >
        {/* Import */}
        <div
          className="mt-5 overflow-hidden rounded-xl border"
          style={{ borderColor: 'var(--bg500)', background: 'var(--bg900)' }}
        >
          <div
            className="border-b px-4 py-2 text-[11px] font-semibold uppercase tracking-wider"
            style={{ borderColor: 'var(--bg700)', color: 'var(--bg400)', background: 'var(--bg800)' }}
          >
            Import
          </div>
          <pre className="px-5 py-3 text-[13px]" style={{ color: 'var(--bg100)' }}>
            <code>{CODE_IMPORT}</code>
          </pre>
        </div>
      </GuideHeader>

      <div className="mb-10 h-px" style={{ background: 'var(--bg600)' }} />

      {/* Variants */}
      <GuideSection
        title="Variants"
        description="error(빨강) · success(초록) · neutral(흰색) 세 가지 색상 테마. 숫자가 두 자리 이상이면 pill 형태로 자동 전환됩니다."
        preview={
          <div className="flex flex-col gap-[20px]">
            {(['error', 'success', 'neutral'] as const).map((v) => (
              <div key={v} className="flex items-center gap-[16px]">
                <span className="w-[60px] text-[11px] font-medium" style={{ color: 'var(--bg300)' }}>{v}</span>
                <div className="flex items-center gap-[12px]">
                  <Badge count={1}  variant={v} />
                  <Badge count={68} variant={v} />
                  <Badge dot        variant={v} />
                </div>
              </div>
            ))}
          </div>
        }
        code={CODE_VARIANTS}
      />

      {/* Sizes */}
      <GuideSection
        title="Sizes"
        description="default(h-24px) 와 lg(h-40px) 두 가지 사이즈를 제공합니다."
        preview={
          <div className="flex items-end gap-[20px]">
            <div className="flex flex-col items-center gap-[8px]">
              <Badge count={13} variant="success" size="default" />
              <span className="text-[11px]" style={{ color: 'var(--bg300)' }}>default</span>
            </div>
            <div className="flex flex-col items-center gap-[8px]">
              <Badge count={13} variant="success" size="lg" />
              <span className="text-[11px]" style={{ color: 'var(--bg300)' }}>lg</span>
            </div>
          </div>
        }
        code={CODE_SIZES}
      />

      {/* Max */}
      <GuideSection
        title="Max Clipping"
        description={'max prop을 설정하면 count가 max를 초과할 때 "max+"로 표시합니다.'}
        preview={
          <div className="flex items-center gap-[16px]">
            <div className="flex flex-col items-center gap-[8px]">
              <Badge count={5}   max={99} variant="error" />
              <span className="text-[11px]" style={{ color: 'var(--bg300)' }}>count=5</span>
            </div>
            <div className="flex flex-col items-center gap-[8px]">
              <Badge count={99}  max={99} variant="error" />
              <span className="text-[11px]" style={{ color: 'var(--bg300)' }}>count=99</span>
            </div>
            <div className="flex flex-col items-center gap-[8px]">
              <Badge count={999} max={99} variant="error" />
              <span className="text-[11px]" style={{ color: 'var(--bg300)' }}>count=999</span>
            </div>
          </div>
        }
        code={CODE_MAX}
      />

      {/* Positioning example */}
      <GuideSection
        title="Usage — 오버레이 배치"
        description="absolute 포지셔닝으로 아이콘·버튼에 겹쳐서 사용합니다."
        preview={
          <div className="flex items-center gap-[32px]">
            {/* Bell */}
            <div className="relative inline-flex">
              <div
                className="size-[40px] flex items-center justify-center rounded-full"
                style={{ background: 'var(--wh10)' }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--wh80)' }}>
                  <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                  <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                </svg>
              </div>
              <Badge count={3} variant="error" className="absolute -top-[4px] -right-[4px]" />
            </div>

            {/* Chat bubble */}
            <div className="relative inline-flex">
              <div
                className="size-[40px] flex items-center justify-center rounded-full"
                style={{ background: 'var(--wh10)' }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--wh80)' }}>
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                </svg>
              </div>
              <Badge count={68} variant="success" className="absolute -top-[4px] -right-[4px]" />
            </div>

            {/* Dot only */}
            <div className="relative inline-flex">
              <div
                className="size-[40px] flex items-center justify-center rounded-full"
                style={{ background: 'var(--wh10)' }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--wh80)' }}>
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="8" x2="12" y2="12" />
                  <line x1="12" y1="16" x2="12.01" y2="16" />
                </svg>
              </div>
              <Badge dot variant="error" className="absolute top-[2px] right-[2px]" />
            </div>
          </div>
        }
        code={CODE_USAGE}
      />

      {/* API */}
      <section className="mb-12">
        <h3 className="mb-1 text-[15px] font-semibold tracking-tight" style={{ color: 'var(--wh100)' }}>
          API Reference
        </h3>
        <p className="mb-4 text-sm leading-6" style={{ color: 'var(--bg200)' }}>
          <code className="rounded px-1.5 py-0.5 text-[12px]" style={{ background: 'var(--bg700)', color: 'var(--info)' }}>
            BadgeProps
          </code>{' '}
          인터페이스에 정의된 모든 prop을 나열합니다.
        </p>
        <div className="overflow-hidden rounded-xl border" style={{ borderColor: 'var(--bg500)' }}>
          <table className="w-full text-sm">
            <thead>
              <tr style={{ background: 'var(--bg800)', borderBottom: '1px solid var(--bg500)' }}>
                {['Prop', 'Type', 'Default', 'Description'].map((h) => (
                  <th key={h} className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--bg300)' }}>
                    {h}
                  </th>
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
