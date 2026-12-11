'use client';

import { ExternalLink } from 'lucide-react';
import { GuideHeader } from './GuideHeader';
import { CodeBlock } from './CodeBlock';

const SCALE: { size: number; lineHeight: number | '—'; weight: string; usage: string; tw: string }[] = [
  { size: 36, lineHeight: 32, weight: '600 SemiBold', usage: '서비스 타이틀 (.title-service)', tw: 'text-4xl' },
  { size: 24, lineHeight: '—', weight: '600 SemiBold', usage: '콘텐츠 타이틀 (.title-content)', tw: 'text-2xl' },
  { size: 22, lineHeight: 32, weight: '600 SemiBold', usage: '선생님 이름, h1', tw: 'text-[22px]' },
  { size: 20, lineHeight: 28, weight: '400–600', usage: '섹션 타이틀, 카드 헤더', tw: 'text-xl' },
  { size: 16, lineHeight: 24, weight: '400–600', usage: '본문, 버튼, 셀 값', tw: 'text-base' },
  { size: 14, lineHeight: 20, weight: '400 Regular', usage: '라벨, 보조 텍스트', tw: 'text-sm' },
  { size: 13, lineHeight: 18, weight: '400–500', usage: '작은 라벨, 메뉴', tw: 'text-[13px]' },
  { size: 12, lineHeight: 16, weight: '400 Regular', usage: '캡션, 뱃지', tw: 'text-xs' },
  { size: 11, lineHeight: 16, weight: '400 Regular', usage: '차트 축 등', tw: 'text-[11px]' },
];

const IMPORT_SNIPPET = `@import url('https://cdn.jsdelivr.net/gh/orioncactus/pretendard/dist/web/static/pretendard.css');`;

export default function FontGuide() {
  return (
    <div>
      <GuideHeader
        title="Font"
        description="Pretendard(CDN)을 기본 서체로 사용합니다. 크기·행간은 아래 표를 기준으로 지정하고, Tailwind로 작업할 때는 표의 클래스명을 그대로 사용하세요."
        badge={null}
        tags={['Pretendard', 'Typography', 'Scale']}
      >
        <a
          href="https://cactus.tistory.com/306"
          target="_blank"
          rel="noreferrer"
          className="mt-4 inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-[13px] font-semibold transition-opacity hover:opacity-90"
          style={{ background: 'var(--primary)', color: '#fff' }}
        >
          Pretendard 설치 가이드 바로가기
          <ExternalLink size={14} />
        </a>
      </GuideHeader>

      <h3 className="mb-3 text-[15px] font-semibold" style={{ color: 'var(--wh100)' }}>
        설치 방법 — CDN Import
      </h3>
      <p className="mb-3 text-[13px] leading-relaxed" style={{ color: 'var(--bg200)' }}>
        패키지 설치 없이 <code className="rounded px-1 py-0.5" style={{ background: 'var(--bg700)', color: 'var(--info)' }}>globals.css</code> 최상단에 아래 한 줄만 추가하면 Pretendard 전체 웨이트가 적용됩니다.
      </p>
      <div className="mb-10 overflow-hidden rounded-xl border" style={{ borderColor: 'var(--bg600)' }}>
        <CodeBlock code={IMPORT_SNIPPET} language="css" />
      </div>

      <h3 className="mb-3 text-[15px] font-semibold" style={{ color: 'var(--wh100)' }}>
        Type Scale
      </h3>
      <div className="overflow-hidden rounded-xl border" style={{ borderColor: 'var(--bg600)' }}>
        <table className="w-full text-sm">
          <thead>
            <tr style={{ background: 'var(--bg800)', borderBottom: '1px solid var(--bg600)' }}>
              {['Preview', 'Size', 'Tailwind', 'Line Height', 'Weight', 'Usage'].map((h) => (
                <th
                  key={h}
                  className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider"
                  style={{ color: 'var(--bg300)' }}
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody style={{ background: 'var(--bg900)' }}>
            {SCALE.map((row) => (
              <tr key={row.size} className="border-b last:border-0" style={{ borderColor: 'var(--bg700)' }}>
                <td className="px-4 py-3">
                  <span
                    style={{
                      color: 'var(--wh100)',
                      fontSize: row.size,
                      lineHeight: row.lineHeight === '—' ? undefined : `${row.lineHeight}px`,
                      fontWeight: row.size >= 20 ? 600 : 400,
                    }}
                  >
                    QupidAI 가나다
                  </span>
                </td>
                <td className="px-4 py-3 font-mono text-[13px]" style={{ color: 'var(--primary)' }}>
                  {row.size}px
                </td>
                <td className="px-4 py-3 font-mono text-[13px]" style={{ color: 'var(--success)' }}>
                  {row.tw}
                </td>
                <td className="px-4 py-3 font-mono text-[13px]" style={{ color: 'var(--info)' }}>
                  {row.lineHeight === '—' ? '—' : `${row.lineHeight}px`}
                </td>
                <td className="px-4 py-3 text-[13px]" style={{ color: 'var(--bg200)' }}>
                  {row.weight}
                </td>
                <td className="px-4 py-3 text-[13px]" style={{ color: 'var(--bg100)' }}>
                  {row.usage}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
