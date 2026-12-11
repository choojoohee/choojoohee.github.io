'use client';

import { Download } from 'lucide-react';
import { GuideHeader } from './GuideHeader';

interface LogoAsset {
  label: string;
  desc: string;
  src: string;
  /** 미리보기 카드 배경 — 로고 색상과 대비되는 쪽 */
  cardBg: string;
  imgClassName: string;
}

const ASSETS: LogoAsset[] = [
  {
    label: '심볼',
    desc: '심볼 단독 사용 — 파비콘, 아바타, 로딩 스피너 등 좁은 영역',
    src: '/qupid-ai/images/QupidAI-logo-symbol.svg',
    cardBg: 'var(--bg1000)',
    imgClassName: 'h-[84px] w-auto',
  },
  {
    label: '워드마크',
    desc: '텍스트 로고 단독 사용 — 심볼과 별도로 배치할 때',
    src: '/qupid-ai/images/QupidAI-logo-Wordmark.svg',
    cardBg: 'var(--bg1000)',
    imgClassName: 'h-[24px] w-auto',
  },
  {
    label: '조합형 로고 (가로)',
    desc: '심볼 + 워드마크 가로 조합 — GNB, 로딩 화면 등 기본형',
    src: '/qupid-ai/images/QupidAI-logo.svg',
    cardBg: 'var(--bg1000)',
    imgClassName: 'h-[34px] w-auto',
  },
  {
    label: '워드마크 (Black)',
    desc: '밝은 배경용 — 흰색 카드/문서 등',
    src: '/qupid-ai/images/QupidAI-logo-black.svg',
    cardBg: '#ffffff',
    imgClassName: 'h-[20px] w-auto',
  },
];

export default function LogoGuide() {
  return (
    <div>
      <GuideHeader
        title="Logo"
        description="심볼과 워드마크가 결합된 형태가 기본 로고입니다. 일관된 커뮤니케이션을 위해 형태·색상·비율을 임의로 변형하지 말고 아래 원본 파일을 그대로 사용해 주세요."
        badge={null}
        tags={['Brand', 'Assets', 'SVG']}
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {ASSETS.map((asset) => (
          <div
            key={asset.label}
            className="overflow-hidden rounded-xl border"
            style={{ borderColor: 'var(--bg600)' }}
          >
            <div className="flex items-center justify-between px-4 pt-3">
              <span className="text-[13px] font-medium" style={{ color: 'var(--bg200)' }}>
                {asset.label}
              </span>
              <a
                href={asset.src}
                download
                className="flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-[12px] font-medium transition-colors hover:bg-white/10"
                style={{ color: 'var(--primary)' }}
              >
                <Download size={13} />
                다운로드
              </a>
            </div>
            <div
              className="flex h-[160px] items-center justify-center"
              style={{ background: asset.cardBg }}
            >
              <img src={asset.src} alt={asset.label} className={asset.imgClassName} />
            </div>
            <p className="px-4 py-3 text-[12px] leading-relaxed" style={{ color: 'var(--bg300)' }}>
              {asset.desc}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
