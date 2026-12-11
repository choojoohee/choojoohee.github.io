'use client';

import { Footer } from './components/Footer';
import { GuideHeader } from './GuideHeader';
import { GuideSection } from './GuideSectionComponent';

// ─── Code snippets ────────────────────────────────────────────────────────────
const CODE_IMPORT = `import { Footer } from '@/app/design/components/Footer';`;

const CODE_PC = `{/* PC (기본) */}
<Footer />`;

const CODE_MOBILE = `{/* Mobile */}
<Footer mobile />`;

const CODE_INTERACTIONS = `{/* 인터랙션은 컴포넌트 내부에서 자동 처리됩니다 */}

// SNS 아이콘 hover → 플랫폼 이름 툴팁 표시
// 로고 hover → 마우스 위치 따라 radial 글로우 + "QupidAI 바로가기" 커서 툴팁
<Footer />`;

const API_ROWS = [
  { prop: 'mobile',    type: 'boolean', def: 'false',     desc: '모바일 레이아웃 (px-20, column 스택, 폰트 조정)' },
  { prop: 'className', type: 'string',  def: 'undefined', desc: '루트 footer 요소에 추가할 Tailwind 클래스' },
];

// ─── Component ────────────────────────────────────────────────────────────────
export default function FooterGuide() {
  return (
    <div>
      <GuideHeader
        title="Footer"
        description="SNS 채널 안내 + 회사 정보 + 법적 링크로 구성된 사이트 푸터 컴포넌트입니다. PC / Mobile 두 가지 레이아웃과 SNS 아이콘 툴팁, 로고 글로우 인터랙션을 기본으로 제공합니다."
        badge="Stable"
        tags={['Layout', 'SNS', 'Responsive', 'Interactive']}
      >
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

      {/* PC */}
      <GuideSection
        title="PC Layout"
        description="1440px 기준. SNS 헤딩과 아이콘·로고를 양쪽으로 배치합니다. 로고에 마우스를 올리면 radial 글로우와 커서 툴팁이 활성화됩니다."
        preview={
          <div className="overflow-hidden rounded-xl border w-full -mx-2" style={{ borderColor: 'var(--bg500)' }}>
            <Footer />
          </div>
        }
        code={CODE_PC}
      />

      {/* Mobile */}
      <GuideSection
        title="Mobile Layout"
        description="375px 기준. 헤딩 → SNS 아이콘 + 로고 → 회사 정보 → 법적 링크로 세로 스택됩니다."
        preview={
          <div
            className="overflow-hidden rounded-xl border"
            style={{ borderColor: 'var(--bg500)', maxWidth: '375px' }}
          >
            <Footer mobile />
          </div>
        }
        code={CODE_MOBILE}
      />

      {/* Interactions */}
      <GuideSection
        title="Interactions"
        description="모든 인터랙션은 컴포넌트 내부에서 자동 처리됩니다. 별도 prop 없이 사용하면 됩니다."
        preview={
          <div className="space-y-[12px]">
            {[
              { title: 'SNS 아이콘 hover', desc: '카카오·인스타그램·블로그 아이콘에 마우스를 올리면 플랫폼 이름 툴팁이 하단에 표시됩니다.' },
              { title: '로고 hover — 글로우', desc: '로고 링크 위에서 마우스를 움직이면 커서를 따라 보라색 radial gradient가 SNS 섹션 전체에 부드럽게 번집니다.' },
              { title: '로고 hover — 커서 툴팁', desc: '"QupidAI 바로가기" 텍스트가 커서 오른쪽 하단에 붙어서 따라옵니다.' },
            ].map(({ title, desc }) => (
              <div
                key={title}
                className="rounded-[10px] border px-[16px] py-[12px]"
                style={{ borderColor: 'var(--bg500)', background: 'var(--bg800)' }}
              >
                <p className="text-[13px] font-semibold mb-[4px]" style={{ color: 'var(--wh90)' }}>{title}</p>
                <p className="text-[12px] leading-relaxed" style={{ color: 'var(--bg200)' }}>{desc}</p>
              </div>
            ))}
          </div>
        }
        code={CODE_INTERACTIONS}
      />

      {/* API */}
      <section className="mb-12">
        <h3 className="mb-1 text-[15px] font-semibold tracking-tight" style={{ color: 'var(--wh100)' }}>
          API Reference
        </h3>
        <p className="mb-4 text-sm leading-6" style={{ color: 'var(--bg200)' }}>
          <code
            className="rounded px-1.5 py-0.5 text-[12px]"
            style={{ background: 'var(--bg700)', color: 'var(--info)' }}
          >
            FooterProps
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
