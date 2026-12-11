'use client';

import {
  BottomCTA,
  BottomCTAActions,
  BottomCTAInner,
  type BottomCTAContentType,
} from './components/CTAbottom';
import Link from 'next/link';
import { GuideHeader } from './GuideHeader';
import { GuideSection } from './GuideSectionComponent';

const CAREER_PRIMARY = '나의 진로 성향 알아보기';
const CAREER_SECONDARY = '서비스 바로가기';

const FIGMA_TYPES: {
  type: BottomCTAContentType;
  figmaName: string;
  title: string;
  description: string;
  primaryLabel?: string;
  secondaryLabel?: string;
}[] = [
  {
    type: 'disable',
    figmaName: 'disable',
    title: 'disable',
    description: '단일 CTA 비활성. 회색 필드 + 연한 라벨.',
  },
  {
    type: 'enabled',
    figmaName: 'enabled',
    title: 'enabled',
    description: '단일 Primary CTA.',
  },
  {
    type: 'enabledSkip',
    figmaName: 'enabled+Skip',
    title: 'enabled+Skip',
    description: 'Primary CTA 아래 건너뛰기 텍스트 링크.',
  },
  {
    type: 'seconFillPrimary',
    figmaName: 'SeconFill+primary',
    title: 'SeconFill+primary',
    description: '세로 스택 — Primary 위, Secondary Fill(연한 배경·보라 텍스트) 아래.',
    primaryLabel: CAREER_PRIMARY,
    secondaryLabel: CAREER_SECONDARY,
  },
  {
    type: 'seconLinePrimary',
    figmaName: 'SeconLine+primary',
    title: 'SeconLine+primary',
    description: '세로 스택 — Primary 위, Secondary Line(outline) 아래.',
    primaryLabel: CAREER_PRIMARY,
    secondaryLabel: CAREER_SECONDARY,
  },
  {
    type: 'primarySecondary',
    figmaName: 'Primary / Secondary CTA',
    title: 'Primary / Secondary CTA',
    description: '가로 1:1 — Secondary(dark) 왼쪽, Primary 오른쪽.',
    primaryLabel: CAREER_PRIMARY,
    secondaryLabel: CAREER_SECONDARY,
  },
];

function typeCodeSnippet(
  type: BottomCTAContentType,
  primaryLabel?: string,
  secondaryLabel?: string,
): string {
  const lines = [
    `'use client';`,
    ``,
    `import { BottomCTA } from '@/app/design/components/CTAbottom';`,
    ``,
    `export default function Example() {`,
    `  return (`,
    `    <BottomCTA`,
    `      variant="inline"`,
    `      type="${type}"`,
  ];
  if (primaryLabel) lines.push(`      primaryLabel="${primaryLabel}"`);
  if (secondaryLabel) lines.push(`      secondaryLabel="${secondaryLabel}"`);
  lines.push(`    />`, `  );`, `}`);
  return lines.join('\n');
}

export default function BottomCTAGuidePage() {
  return (
    <div>
      <GuideHeader
        title="CTA · Bottom"
        description="CTA · Bottom — 페이지·플로우 하단 고정 액션 바. Figma 콘텐츠 타입은 type prop으로 맞춥니다. 바 고정은 placement(또는 variant)로 fixed | inline 입니다. 커스텀 조합은 BottomCTAInner + BottomCTAActions를 직접 쓸 수 있습니다."
        badge="Stable"
        tags={['Action', 'Layout', 'Fixed Bar']}
      >
        <div
          className="mt-5 rounded-xl overflow-hidden border"
          style={{ borderColor: 'var(--bg500)', backgroundColor: 'var(--bg900)' }}
        >
          <div
            className="px-4 py-2 border-b text-[11px] font-semibold uppercase tracking-wider"
            style={{
              borderColor: 'var(--bg700)',
              color: 'var(--bg400)',
              backgroundColor: 'var(--bg800)',
            }}
          >
            Import
          </div>
          <pre className="px-5 py-3 text-[13px]" style={{ color: 'var(--bg100)' }}>
            <code>{`import {
  BottomCTA,
  BottomCTAActions,
  BottomCTAInner,
  type BottomCTAContentType,
} from '@/app/design/components/CTAbottom';`}</code>
          </pre>
        </div>
      </GuideHeader>

      <div className="h-px mb-10" style={{ backgroundColor: 'var(--bg600)' }} />

      {FIGMA_TYPES.map((item) => (
        <GuideSection
          key={item.type}
          tabBarBackground="var(--bg800)"
          previewClassName="items-stretch min-h-[160px]"
          title={`${item.title} (${item.figmaName})`}
          description={item.description}
          preview={
            <div className="w-full max-w-md">
              <BottomCTA
                variant="inline"
                type={item.type}
                primaryLabel={item.primaryLabel}
                secondaryLabel={item.secondaryLabel}
              />
            </div>
          }
          code={typeCodeSnippet(item.type, item.primaryLabel, item.secondaryLabel)}
        />
      ))}

      <GuideSection
        tabBarBackground="var(--bg800)"
        previewClassName="items-stretch min-h-[160px]"
        title="Custom (BottomCTAActions)"
        description="프리셋 외 조합이 필요하면 Inner 안에 BottomCTAActions만 넣습니다."
        preview={
          <div className="w-full max-w-md">
            <BottomCTA variant="inline">
              <BottomCTAInner>
                <BottomCTAActions type="enabledSkip" />
              </BottomCTAInner>
            </BottomCTA>
          </div>
        }
        code={`import { BottomCTA, BottomCTAActions, BottomCTAInner } from '@/app/design/components/CTAbottom';

<BottomCTA variant="inline">
  <BottomCTAInner>
    <BottomCTAActions type="enabledSkip" />
  </BottomCTAInner>
</BottomCTA>`}
      />

      <GuideSection
        tabBarBackground="var(--bg800)"
        previewClassName="items-stretch min-h-[120px]"
        title="Fixed placement"
        description="placement 생략 시 fixed. 실제 고정 예시는 홈 하단을 참고하세요."
        preview={
          <p className="max-w-md text-center text-sm leading-6" style={{ color: 'var(--bg300)' }}>
            인라인 미리보기에서는 fixed가 어색합니다.{' '}
            <Link href="/" className="underline underline-offset-2" style={{ color: 'var(--primary)' }}>
              홈
            </Link>
            에서 확인하세요.
          </p>
        }
        code={`<BottomCTA type="primarySecondary" primaryLabel="${CAREER_PRIMARY}" secondaryLabel="${CAREER_SECONDARY}" />`}
      />

      <section className="mb-12">
        <h3 className="text-[15px] font-semibold tracking-tight mb-4" style={{ color: 'var(--wh100)' }}>
          API Reference
        </h3>
        <div className="rounded-xl border overflow-hidden" style={{ borderColor: 'var(--bg500)' }}>
          <table className="w-full text-sm">
            <thead>
              <tr style={{ backgroundColor: 'var(--bg800)', borderBottom: '1px solid var(--bg500)' }}>
                {['Symbol', 'Prop', 'Type', 'Default', 'Description'].map((h) => (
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
                {
                  sym: 'BottomCTA',
                  prop: 'type',
                  type: 'BottomCTAContentType',
                  def: '—',
                  desc: 'Figma 콘텐츠 타입 (children 없을 때 프리셋)',
                },
                {
                  sym: 'BottomCTA',
                  prop: 'placement / variant',
                  type: "'fixed' | 'inline'",
                  def: "'fixed'",
                  desc: 'fixed: 뷰포트 하단, inline: 카드·가이드 임베드',
                },
                {
                  sym: 'BottomCTA',
                  prop: 'primaryLabel, secondaryLabel, skipLabel',
                  type: 'string',
                  def: '타입별 기본 문구',
                  desc: '버튼·건너뛰기 라벨',
                },
                {
                  sym: 'BottomCTAActions',
                  prop: 'type',
                  type: 'BottomCTAContentType',
                  def: '—',
                  desc: 'Inner 안에서 타입별 UI만 렌더',
                },
                {
                  sym: 'BottomCTAInner',
                  prop: 'fill',
                  type: 'boolean',
                  def: 'false',
                  desc: '커스텀 children 가로 1:1 분배',
                },
              ].map((row) => (
                <tr
                  key={`${row.sym}-${row.prop}`}
                  className="border-b last:border-0"
                  style={{ borderColor: 'var(--bg700)' }}
                >
                  <td className="px-4 py-3 text-[13px]" style={{ color: 'var(--wh80)' }}>
                    {row.sym}
                  </td>
                  <td className="px-4 py-3 text-[13px]" style={{ color: 'var(--primary)' }}>
                    {row.prop}
                  </td>
                  <td className="px-4 py-3 text-[12px]" style={{ color: 'var(--info)' }}>
                    {row.type}
                  </td>
                  <td className="px-4 py-3 text-[13px]" style={{ color: 'var(--bg200)' }}>
                    {row.def}
                  </td>
                  <td className="px-4 py-3 text-[13px]" style={{ color: 'var(--bg100)' }}>
                    {row.desc}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}