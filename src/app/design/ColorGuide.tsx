'use client';

import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { GuideHeader } from './GuideHeader';

interface Swatch {
  name: string;
  value: string;
  /** 스와치 위에 표시할 텍스트 색상 — 밝은 배경엔 어둡게 */
  textOn?: string;
}

function SwatchGrid({ swatches }: { swatches: Swatch[] }) {
  const [copied, setCopied] = useState<string | null>(null);

  const handleCopy = (token: string) => {
    const tailwindClass = `[var(${token})]`;
    navigator.clipboard.writeText(tailwindClass);
    setCopied(token);
    window.setTimeout(() => setCopied((c) => (c === token ? null : c)), 1200);
  };

  return (
    <div className="mb-10 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
      {swatches.map((s) => (
        <button
          key={s.name}
          type="button"
          onClick={() => handleCopy(s.name)}
          className="group overflow-hidden rounded-xl border text-left transition-transform hover:-translate-y-0.5"
          style={{ borderColor: 'var(--bg600)' }}
        >
          <div
            className="flex h-16 items-end justify-end p-2"
            style={{ background: s.value.startsWith('var(') ? s.value : s.value }}
          >
            <span
              className="flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[10px] font-medium opacity-0 transition-opacity group-hover:opacity-100"
              style={{ background: 'rgba(0,0,0,0.55)', color: '#fff' }}
            >
              {copied === s.name ? <Check size={11} /> : <Copy size={11} />}
              {copied === s.name ? 'Copied' : 'Copy'}
            </span>
          </div>
          <div className="px-3 py-2" style={{ background: 'var(--bg800)' }}>
            <p className="text-[12px] font-semibold" style={{ color: 'var(--wh100)' }}>
              {s.name}
            </p>
            <p className="font-mono text-[11px]" style={{ color: 'var(--bg100)' }}>
              {s.value}
            </p>
          </div>
        </button>
      ))}
    </div>
  );
}

const PRIMARY: Swatch[] = [
  { name: '--primary', value: '#875FFF' },
  { name: '--primary100', value: '#F1ECFD' },
  { name: '--primary200', value: '#E8DBF9' },
  { name: '--primary300', value: '#D8BEFD' },
  { name: '--primary400', value: '#C397F9' },
  { name: '--primary500', value: '#B882FC' },
  { name: '--primary600', value: '#8E42F3' },
  { name: '--primary700', value: '#5300D3' },
  { name: '--primary800', value: '#4A178C' },
  { name: '--primary900', value: '#27005A' },
];

const BLUE: Swatch[] = [
  { name: '--blue100', value: '#E8E6FF' },
  { name: '--blue200', value: '#E1DDFE' },
  { name: '--blue300', value: '#C8C3FF' },
  { name: '--blue400', value: '#A69DFF' },
  { name: '--blue500', value: '#9181F5' },
  { name: '--blue600', value: '#7761FF' },
  { name: '--blue700', value: '#5F22EB' },
  { name: '--blue800', value: '#150C5D' },
  { name: '--blue900', value: '#080135' },
];

const BACKGROUND: Swatch[] = [
  { name: '--bg', value: '#191919' },
  { name: '--bg100', value: '#C6C3CB' },
  { name: '--bg200', value: '#9C99A2' },
  { name: '--bg300', value: '#615E67' },
  { name: '--bg350', value: '#504C5F' },
  { name: '--bg400', value: '#4A4850' },
  { name: '--bg500', value: '#3A3746' },
  { name: '--bg600', value: '#2D2B37' },
  { name: '--bg700', value: '#302E38' },
  { name: '--bg800', value: '#24222F' },
  { name: '--bg900', value: '#1C1B23' },
  { name: '--bg1000', value: '#111111' },
];

const SEMANTIC: Swatch[] = [
  { name: '--info', value: '#3A9BFE' },
  { name: '--warning', value: '#FF5A65' },
  { name: '--success', value: '#05C168' },
];

const WHITE_OPACITY: Swatch[] = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100].map((n) => ({
  name: `--wh${n}`,
  value: `rgba(255, 255, 255, ${n / 100})`,
}));

export default function ColorGuide() {
  return (
    <div>
      <GuideHeader
        title="Color Guide"
        description="src/app/globals.css에 정의된 CSS 변수입니다. 컴포넌트에서 hex를 직접 쓰지 않고 항상 var(--token) 형태로 참조합니다. 스와치를 클릭하면 Next.js에 바로 붙여넣을 수 있는 Tailwind 클래스(예: bg-[var(--primary)])가 복사됩니다."
        badge={null}
        tags={['Tokens', 'CSS Variables', 'globals.css']}
      />

      <h3 className="mb-3 text-[15px] font-semibold" style={{ color: 'var(--wh100)' }}>
        Primary (Purple)
      </h3>
      <SwatchGrid swatches={PRIMARY} />

      <h3 className="mb-3 text-[15px] font-semibold" style={{ color: 'var(--wh100)' }}>
        Blue
      </h3>
      <SwatchGrid swatches={BLUE} />

      <h3 className="mb-3 text-[15px] font-semibold" style={{ color: 'var(--wh100)' }}>
        Background (Neutral Dark)
      </h3>
      <SwatchGrid swatches={BACKGROUND} />

      <h3 className="mb-3 text-[15px] font-semibold" style={{ color: 'var(--wh100)' }}>
        Semantic
      </h3>
      <SwatchGrid swatches={SEMANTIC} />

      <h3 className="mb-3 text-[15px] font-semibold" style={{ color: 'var(--wh100)' }}>
        White Opacity
      </h3>
      <div
        className="mb-10 flex flex-wrap gap-3 rounded-xl border p-4"
        style={{ borderColor: 'var(--bg600)', background: 'var(--bg1000)' }}
      >
        {WHITE_OPACITY.map((s) => (
          <div key={s.name} className="flex flex-col items-center gap-2">
            <div
              className="size-12 rounded-full border"
              style={{ background: s.value, borderColor: 'var(--bg600)' }}
            />
            <span className="text-[11px] font-medium" style={{ color: 'var(--bg200)' }}>
              {s.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
