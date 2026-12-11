'use client';

import Button from './components/Button';
import { GuideHeader } from './GuideHeader';
import { GuideSection } from './GuideSectionComponent';

export default function ButtonGuidePage() {
  return (
    <div>
      {/* ── Header ── */}
      <GuideHeader
        title="Button"
        description="인터랙티브 액션을 트리거하는 버튼 컴포넌트입니다. variant, styleType, size, shape prop으로 Figma 디자인의 모든 버튼 스타일을 커버합니다."
        badge="Stable"
        tags={['Interactive', 'Action', 'Form']}
      >
        {/* import snippet */}
        <div
          className="mt-5 rounded-xl overflow-hidden border"
          style={{ borderColor: 'var(--bg500)', background: 'var(--bg900)' }}
        >
          <div
            className="px-4 py-2 border-b text-[11px] font-semibold uppercase tracking-wider"
            style={{ borderColor: 'var(--bg700)', color: 'var(--bg400)', background: 'var(--bg800)' }}
          >
            Import
          </div>
          <pre
            className="px-5 py-3 text-[13px]"
            style={{ color: 'var(--bg100)' }}
          >
            <code>{`import Button from '@/app/design/components/Button';`}</code>
          </pre>
        </div>
      </GuideHeader>

      <div className="h-px mb-10" style={{ background: 'var(--bg600)' }} />

      {/* ── Sections ── */}

      <GuideSection
        tabBarBackground="var(--bg800)"
        title="Default"
        description="기본 버튼입니다. variant=primary, styleType=filled, size=lg, shape=pill."
        preview={<Button>ButtonCTA</Button>}
        code={`<Button>ButtonCTA</Button>`}
      />

      <GuideSection
        tabBarBackground="var(--bg800)"
        title="Variant"
        description="primary(보라), dark(검정), white(흰) 세 가지 색상 계열을 제공합니다."
        preview={
          <>
            <Button variant="primary">Primary</Button>
            <Button variant="dark">Dark</Button>
            <Button variant="white">White</Button>
          </>
        }
        code={`<Button variant="primary">Primary</Button>
<Button variant="dark">Dark</Button>
<Button variant="white">White</Button>`}
      />

      <GuideSection
        tabBarBackground="var(--bg800)"
        title="StyleType"
        description="filled(채움), outline(테두리), text(텍스트만), link(밑줄) 네 가지 스타일입니다."
        preview={
          <>
            <Button styleType="filled">Filled</Button>
            <Button styleType="outline">Outline</Button>
            <Button styleType="text">Text</Button>
            <Button styleType="link">Link</Button>
          </>
        }
        code={`<Button styleType="filled">Filled</Button>
<Button styleType="outline">Outline</Button>
<Button styleType="text">Text</Button>
<Button styleType="link">Link</Button>`}
      />

      <GuideSection
        tabBarBackground="var(--bg800)"
        title="Size"
        description="lg(56px), md(48px), sm(36px) 세 가지 크기입니다."
        preview={
          <>
            <Button size="lg">Large</Button>
            <Button size="md">Medium</Button>
            <Button size="sm">Small</Button>
          </>
        }
        code={`<Button size="lg">Large</Button>
<Button size="md">Medium</Button>
<Button size="sm">Small</Button>`}
      />

      <GuideSection
        tabBarBackground="var(--bg800)"
        title="Shape"
        description="pill(rounded-full 캡슐형)과 rect(rounded-xl 직사각형) 두 가지 모양입니다."
        preview={
          <>
            <div className="flex flex-col items-center gap-2">
              <span className="text-[11px]" style={{ color: 'var(--bg300)' }}>pill</span>
              <Button shape="pill">ButtonCTA</Button>
            </div>
            <div className="flex flex-col items-center gap-2">
              <span className="text-[11px]" style={{ color: 'var(--bg300)' }}>rect</span>
              <Button shape="rect">ButtonCTA</Button>
            </div>
          </>
        }
        code={`<Button shape="pill">ButtonCTA</Button>
<Button shape="rect">ButtonCTA</Button>`}
      />

      <GuideSection
        tabBarBackground="var(--bg800)"
        title="Outline Variants"
        description="outline 스타일과 세 가지 variant 조합입니다."
        preview={
          <>
            <Button styleType="outline" variant="primary">Primary</Button>
            <Button styleType="outline" variant="dark">Dark</Button>
            <Button styleType="outline" variant="white">White</Button>
          </>
        }
        code={`<Button styleType="outline" variant="primary">Primary</Button>
<Button styleType="outline" variant="dark">Dark</Button>
<Button styleType="outline" variant="white">White</Button>`}
      />

      <GuideSection
        tabBarBackground="var(--bg800)"
        title="Disabled"
        description="disabled prop 적용 시 opacity 40%, cursor not-allowed 상태가 됩니다."
        preview={
          <>
            <Button disabled>Filled</Button>
            <Button styleType="outline" disabled>Outline</Button>
            <Button styleType="text" disabled>Text</Button>
          </>
        }
        code={`<Button disabled>Filled</Button>
<Button styleType="outline" disabled>Outline</Button>
<Button styleType="text" disabled>Text</Button>`}
      />

      {/* ── Size × Variant Matrix ── */}
      <section className="mb-12">
        <h3 className="text-[15px] font-semibold tracking-tight mb-1" style={{ color: 'var(--wh100)' }}>
          Size × Variant Matrix
        </h3>
        <p className="text-sm mb-4 leading-6" style={{ color: 'var(--bg200)' }}>
          모든 variant × size 조합을 한눈에 확인합니다.
        </p>
        <div
          className="rounded-xl border p-6"
          style={{
            borderColor: 'var(--bg500)',
            backgroundColor: 'var(--bg700)',
            backgroundImage: 'radial-gradient(circle, var(--bg500) 1px, transparent 1px)',
            backgroundSize: '20px 20px',
          }}
        >
          <div className="flex flex-col gap-5">
            {(['primary', 'dark', 'white'] as const).map((v) => (
              <div key={v} className="flex items-center gap-4 flex-wrap">
                <span
                  className="text-[11px] w-14 text-right shrink-0"
                  style={{ color: 'var(--bg300)' }}
                >
                  {v}
                </span>
                <Button variant={v} size="lg">lg</Button>
                <Button variant={v} size="md">md</Button>
                <Button variant={v} size="sm">sm</Button>
                <Button variant={v} size="lg" shape="rect">rect lg</Button>
                <Button variant={v} size="md" shape="rect">rect md</Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── API Reference ── */}
      <section className="mb-12">
        <h3 className="text-[15px] font-semibold tracking-tight mb-4" style={{ color: 'var(--wh100)' }}>
          API Reference
        </h3>
        <div className="rounded-xl border overflow-hidden" style={{ borderColor: 'var(--bg500)' }}>
          <table className="w-full text-sm">
            <thead>
              <tr style={{ background: 'var(--bg800)', borderBottom: '1px solid var(--bg500)' }}>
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
            <tbody style={{ background: 'var(--bg900)' }}>
              {[
                { prop: 'variant', type: "'primary' | 'dark' | 'white'", def: "'primary'", desc: '버튼 색상 계열' },
                { prop: 'styleType', type: "'filled' | 'outline' | 'text' | 'link'", def: "'filled'", desc: '버튼 스타일' },
                { prop: 'size', type: "'lg' | 'md' | 'sm'", def: "'lg'", desc: '버튼 높이 기준 크기' },
                { prop: 'shape', type: "'pill' | 'rect'", def: "'pill'", desc: '버튼 모서리 모양' },
                { prop: 'disabled', type: 'boolean', def: 'false', desc: '비활성화 — opacity 40%, cursor not-allowed' },
                { prop: 'className', type: 'string', def: "''", desc: '추가 Tailwind 클래스 병합' },
                { prop: 'children', type: 'ReactNode', def: '—', desc: '버튼 내부 콘텐츠' },
                { prop: '...props', type: 'ButtonHTMLAttributes', def: '—', desc: 'HTML <button> 기본 속성 전체 지원' },
              ].map((row) => (
                <tr
                  key={row.prop}
                  className="border-b last:border-0"
                  style={{ borderColor: 'var(--bg700)' }}
                >
                  <td
                    className="px-4 py-3 text-[13px]"
                    style={{ color: 'var(--primary)' }}
                  >
                    {row.prop}
                  </td>
                  <td
                    className="px-4 py-3 text-[12px]"
                    style={{ color: 'var(--info)' }}
                  >
                    {row.type}
                  </td>
                  <td
                    className="px-4 py-3 text-[13px]"
                    style={{ color: 'var(--bg200)' }}
                  >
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
