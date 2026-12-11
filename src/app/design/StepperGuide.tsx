'use client';

import Button from './components/Button';
import {
  StepperUI,
  defineStepperLabels,
  type StepperType,
} from './components/Stepper';
import { GuideHeader } from './GuideHeader';
import { GuideSection } from './GuideSectionComponent';
import { useState } from 'react';

/** 가이드 전용 예시 라벨 — 실제 페이지에서는 각 feature/페이지 파일에 정의 */
const GUIDE_LABELS = {
  3: defineStepperLabels(3, ['약관 동의', '기본 정보', '완료']),
  4: defineStepperLabels(4, ['유형 선택', '약관 동의', '기본 정보', '완료']),
  5: defineStepperLabels(5, ['유형 선택', '약관 동의', '기본 정보', '인증', '완료']),
} as const;

function stepperSnippet(opts: {
  type: StepperType;
  currentStep: number;
  labels: readonly string[];
}): string {
  return [
    `'use client';`,
    ``,
    `import { StepperUI, defineStepperLabels } from '@/app/design/components/Stepper';`,
    ``,
    `const SIGNUP_LABELS = defineStepperLabels(${opts.type}, ${JSON.stringify([...opts.labels])});`,
    ``,
    `export default function SignupPage() {`,
    `  const currentStep = ${opts.currentStep};`,
    ``,
    `  return (`,
    `    <StepperUI`,
    `      type={${opts.type}}`,
    `      currentStep={currentStep}`,
    `      labels={SIGNUP_LABELS}`,
    `    />`,
    `  );`,
    `}`,
  ].join('\n');
}

function InteractiveStepperDemo({ type }: { type: StepperType }) {
  const [step, setStep] = useState(1);
  const labels = GUIDE_LABELS[type];

  return (
    <div className="flex flex-col items-center gap-6">
      <StepperUI type={type} currentStep={step} labels={labels} />
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Button
          variant="dark"
          styleType="outline"
          size="sm"
          shape="rect"
          disabled={step <= 1}
          onClick={() => setStep((s) => Math.max(1, s - 1))}
        >
          이전
        </Button>
        <Button
          variant="primary"
          size="sm"
          shape="rect"
          disabled={step >= type}
          onClick={() => setStep((s) => Math.min(type, s + 1))}
        >
          다음
        </Button>
      </div>
    </div>
  );
}

const FIGMA_TYPES: { type: StepperType; title: string }[] = [
  { type: 3, title: 'type = 3' },
  { type: 4, title: 'type = 4' },
  { type: 5, title: 'type = 5' },
];

export default function StepperGuidePage() {
  return (
    <div>
      <GuideHeader
        title="Stepper"
        description="라벨은 페이지·feature 파일에서 defineStepperLabels로 정의한 뒤 labels prop으로 넘깁니다. 생략 시 숫자 스텝만 표시됩니다."
        badge="Stable"
        tags={['Progress', 'Navigation', 'Signup']}
      >
        <div
          className="mt-5 overflow-hidden rounded-xl border"
          style={{ borderColor: 'var(--bg500)', backgroundColor: 'var(--bg900)' }}
        >
          <div
            className="border-b px-4 py-2 text-[11px] font-semibold uppercase tracking-wider"
            style={{
              borderColor: 'var(--bg700)',
              color: 'var(--bg400)',
              backgroundColor: 'var(--bg800)',
            }}
          >
            Import
          </div>
          <pre className="px-5 py-3 text-[13px]" style={{ color: 'var(--bg100)' }}>
            <code>{`import { StepperUI, defineStepperLabels } from '@/app/design/components/Stepper';`}</code>
          </pre>
        </div>
      </GuideHeader>

      <div className="mb-10 h-px" style={{ backgroundColor: 'var(--bg600)' }} />

      <GuideSection
        title="Without labels"
        description="labels를 넘기지 않으면 활성 단계 라벨이 표시되지 않습니다."
        preview={<StepperUI type={4} currentStep={2} />}
        code={[
          `'use client';`,
          ``,
          `import { StepperUI } from '@/app/design/components/Stepper';`,
          ``,
          `export default function Example() {`,
          `  return <StepperUI type={4} currentStep={2} />;`,
          `}`,
        ].join('\n')}
        previewClassName="flex items-center justify-center px-8 py-12"
        tabBarBackground="var(--bg800)"
      />

      <GuideSection
        title="StepperUI — interactive (type 4)"
        description="페이지 상수로 정의한 labels를 전달합니다."
        preview={<InteractiveStepperDemo type={4} />}
        code={stepperSnippet({ type: 4, currentStep: 2, labels: GUIDE_LABELS[4] })}
        previewClassName="flex flex-col items-center justify-center px-8 py-12 min-h-[140px]"
        tabBarBackground="var(--bg800)"
      />

      {FIGMA_TYPES.map(({ type, title }) => (
        <GuideSection
          key={type}
          title={title}
          description={`currentStep 1~${type}`}
          preview={
            <div className="flex flex-col items-center gap-10">
              {Array.from({ length: type }, (_, i) => i + 1).map((n) => (
                <StepperUI key={n} type={type} currentStep={n} labels={GUIDE_LABELS[type]} />
              ))}
            </div>
          }
          code={stepperSnippet({ type, currentStep: 2, labels: GUIDE_LABELS[type] })}
          previewClassName="flex flex-col items-center justify-center px-8 py-12"
          tabBarBackground="var(--bg800)"
        />
      ))}



      <section className="mb-12">
        <h3 className="mb-4 text-[15px] font-semibold tracking-tight" style={{ color: 'var(--wh100)' }}>
          Props
        </h3>
        <div className="overflow-hidden rounded-xl border" style={{ borderColor: 'var(--bg500)' }}>
          <table className="w-full text-left text-sm">
            <thead>
              <tr style={{ backgroundColor: 'var(--bg800)' }}>
                {['Prop', 'Type', 'Default', '설명'].map((h) => (
                  <th
                    key={h}
                    className="px-4 py-2.5 font-semibold"
                    style={{ color: 'var(--bg100)' }}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                ['type', '3 | 4 | 5', '—', '전체 단계 수'],
                ['currentStep', 'number', '—', '현재 단계 (1-based)'],
                ['labels', 'readonly string[]', '—', '페이지에서 정의, length === type'],
              ].map(([prop, typeCol, def, desc]) => (
                <tr key={prop} className="border-t" style={{ borderColor: 'var(--bg600)' }}>
                  <td className="px-4 py-2.5 font-mono text-[13px]" style={{ color: 'var(--primary)' }}>
                    {prop}
                  </td>
                  <td className="px-4 py-2.5 font-mono text-[12px]" style={{ color: 'var(--bg200)' }}>
                    {typeCol}
                  </td>
                  <td className="px-4 py-2.5 font-mono text-[12px]" style={{ color: 'var(--bg300)' }}>
                    {def}
                  </td>
                  <td className="px-4 py-2.5" style={{ color: 'var(--bg200)' }}>
                    {desc}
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
