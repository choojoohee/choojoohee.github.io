'use client';

import Modal from './Modal';
import {
  TermsAgreement,
  TermsAgreementWithCTA,
  areRequiredTermsAgreed,
  type TermsAgreementItem,
} from './components/TermsAgreement';
import { GuideHeader } from './GuideHeader';
import { GuideSection } from './GuideSectionComponent';
import { useState } from 'react';

const SIGNUP_ITEMS: TermsAgreementItem[] = [
  { id: 'terms', label: '이용약관', kind: 'required' },
  { id: 'privacy', label: '개인정보 수집 및 이용', kind: 'required' },
  { id: 'marketing', label: '광고성 정보 수신', kind: 'optional' },
];

const DEMO_ITEMS: TermsAgreementItem[] = [
  ...SIGNUP_ITEMS,
  { id: 'age', label: '만 14세 이상 확인', kind: 'required' },
];

function snippet(opts: { withModal?: boolean }): string {
  const lines = [
    `'use client';`,
    ``,
    `import Modal from '@/app/design/Modal';`,
    `import { TermsAgreement, type TermsAgreementItem } from '@/app/design/components/TermsAgreement';`,
    `import { useState } from 'react';`,
    ``,
    `const ITEMS: TermsAgreementItem[] = [`,
    `  { id: 'terms', label: '이용약관', kind: 'required' },`,
    `  { id: 'marketing', label: '광고성 정보 수신', kind: 'optional' },`,
    `];`,
    ``,
    `export default function SignupTerms() {`,
    `  const [checkedIds, setCheckedIds] = useState<string[]>([]);`,
    opts.withModal ? `  const [viewItem, setViewItem] = useState<TermsAgreementItem | null>(null);` : '',
    ``,
    `  return (`,
    `    <>`,
    `      <TermsAgreement`,
    `        items={ITEMS}`,
    `        checkedIds={checkedIds}`,
    `        onCheckedChange={(ids) => setCheckedIds(ids)}`,
    opts.withModal
      ? `        onView={(item) => setViewItem(item)}`
      : `        onView={(item) => console.log('view', item.id)}`,
    `      />`,
  ].filter(Boolean);

  if (opts.withModal) {
    lines.push(
      `      <Modal`,
      `        isOpen={viewItem !== null}`,
      `        onClose={() => setViewItem(null)}`,
      `        title={viewItem?.label}`,
      `      >`,
      `        <p style={{ color: 'var(--bg200)' }}>약관 본문</p>`,
      `      </Modal>`,
      `    </>`,
      `  );`,
      `}`,
    );
  } else {
    lines.push(`    </>`, `  );`, `}`);
  }

  return lines.join('\n');
}

function SignupFlowDemo() {
  const [viewItem, setViewItem] = useState<TermsAgreementItem | null>(null);

  return (
    <div className="w-full max-w-md overflow-hidden rounded-2xl border" style={{ borderColor: 'var(--bg500)' }}>
      <TermsAgreementWithCTA
        items={SIGNUP_ITEMS}
        nextLabel="다음"
        onView={setViewItem}
        onNext={() => alert('다음 단계')}
        header={
          <>
            <p className="mb-2 text-xs" style={{ color: 'var(--bg300)' }}>
              회원가입
            </p>
            <h2
              className="mb-8 text-[22px] font-bold leading-snug tracking-tight"
              style={{ color: 'var(--wh100)' }}
            >
              회원 약관에
              <br />
              동의해 주세요.
            </h2>
          </>
        }
      />
      <Modal
        isOpen={viewItem !== null}
        onClose={() => setViewItem(null)}
        title={viewItem?.label}
      >
        <p className="text-sm leading-6" style={{ color: 'var(--bg200)' }}>
          {viewItem ? `${viewItem.label} 약관 내용` : ''}
        </p>
      </Modal>
    </div>
  );
}

function InteractiveDemo() {
  const [checkedIds, setCheckedIds] = useState<string[]>([]);
  const [viewItem, setViewItem] = useState<TermsAgreementItem | null>(null);
  const requiredOk = areRequiredTermsAgreed(DEMO_ITEMS, checkedIds);

  return (
    <div className="flex w-full max-w-md flex-col items-stretch gap-4">
      <TermsAgreement
        items={DEMO_ITEMS}
        checkedIds={checkedIds}
        onCheckedChange={(ids) => setCheckedIds(ids)}
        onView={setViewItem}
      />
      <p className="text-center text-xs" style={{ color: requiredOk ? 'var(--success)' : 'var(--bg300)' }}>
        필수 약관 {requiredOk ? '완료' : '미완료'}
      </p>
      <Modal
        isOpen={viewItem !== null}
        onClose={() => setViewItem(null)}
        title={viewItem?.label}
      >
        <p className="text-sm leading-6" style={{ color: 'var(--bg200)' }}>
          {viewItem ? `${viewItem.label} 약관 내용이 여기에 표시됩니다.` : ''}
        </p>
      </Modal>
    </div>
  );
}

function StaticStatesDemo() {
  return (
    <div className="flex w-full max-w-md flex-col gap-8">
      <div>
        <p className="mb-2 text-xs font-medium" style={{ color: 'var(--bg300)' }}>
          all-def — 밝은 회색 박스 · 검은 원·글자
        </p>
        <TermsAgreement items={SIGNUP_ITEMS} defaultCheckedIds={[]} onView={() => {}} />
      </div>
      <div>
        <p className="mb-2 text-xs font-medium" style={{ color: 'var(--bg300)' }}>
          all-act — 연보라 박스 · 보라 원·글자
        </p>
        <TermsAgreement
          items={SIGNUP_ITEMS}
          defaultCheckedIds={SIGNUP_ITEMS.map((i) => i.id)}
          onView={() => {}}
        />
      </div>
    </div>
  );
}

export default function TermsAgreementGuidePage() {
  return (
    <div>
      <GuideHeader
        title="Terms Agreement"
        description="Figma Terms Agreement — 전체 동의(all), 항목(필수/선택). onView로 보기·모달을 연결합니다."
        badge="Stable"
        tags={['Form', 'Checkbox', 'Signup']}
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
            <code>{`import { TermsAgreement, TermsAgreementWithCTA } from '@/app/design/components/TermsAgreement';`}</code>
          </pre>
        </div>
      </GuideHeader>

      <div className="mb-10 h-px" style={{ backgroundColor: 'var(--bg600)' }} />

      <GuideSection
        title="회원가입 — TermsAgreement + BottomCTA"
        description="필수 약관 모두 체크 시 다음 버튼이 primary(enabled). 선택 항목은 미체크여도 활성화됩니다."
        preview={<SignupFlowDemo />}
        code={`'use client';

import { TermsAgreementWithCTA, type TermsAgreementItem } from '@/app/design/components/TermsAgreement';

const ITEMS: TermsAgreementItem[] = [
  { id: 'terms', label: '이용약관', kind: 'required' },
  { id: 'privacy', label: '개인정보 수집 및 이용', kind: 'required' },
  { id: 'marketing', label: '광고성 정보 수신', kind: 'optional' },
];

export default function SignupTermsPage() {
  return (
    <TermsAgreementWithCTA
      items={ITEMS}
      nextLabel="다음"
      onView={(item) => openTermsModal(item)}
      onNext={() => router.push('/signup/next')}
      header={<h1>회원 약관에 동의해 주세요.</h1>}
    />
  );
}`}
        previewClassName="flex justify-center px-4 py-8"
        previewOverflowVisible
        tabBarBackground="var(--bg800)"
      />

      <GuideSection
        title="Interactive + Modal"
        description="전체 동의·개별 체크, 보기 클릭 시 Modal 예시."
        preview={<InteractiveDemo />}
        code={snippet({ withModal: true })}
        previewClassName="flex flex-col items-center px-8 py-10 min-h-[280px]"
        previewOverflowVisible
        tabBarBackground="var(--bg800)"
      />

      <GuideSection
        title="Figma states"
        description="all-def / all-act 및 필수·선택 def·act 조합."
        preview={<StaticStatesDemo />}
        code={snippet({ withModal: false })}
        previewClassName="flex flex-col items-center px-8 py-10"
        tabBarBackground="var(--bg800)"
      />

      <section className="mb-12">
        <h3 className="mb-4 text-[15px] font-semibold tracking-tight" style={{ color: 'var(--wh100)' }}>
          Props
        </h3>
        <div className="overflow-hidden rounded-xl border" style={{ borderColor: 'var(--bg500)' }}>
          <table className="w-full text-left text-sm">
            <thead>
              <tr style={{ backgroundColor: 'var(--bg800)' }}>
                {['Prop', 'Type', 'Default', '설명'].map((h) => (
                  <th key={h} className="px-4 py-2.5 font-semibold" style={{ color: 'var(--bg100)' }}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                ['items', 'TermsAgreementItem[]', '—', '약관 목록 (페이지에서 정의)'],
                ['checkedIds', 'string[]', '—', 'controlled 체크 id'],
                ['onCheckedChange', '(ids, allChecked) => void', '—', '체크 변경'],
                ['onView', '(item) => void', '—', '보기 클릭 → 모달 등'],
                ['allLabel', 'string', '전체 동의', '상단 박스 라벨'],
                ['viewLabel', 'string', '보기', '우측 링크 텍스트'],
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
