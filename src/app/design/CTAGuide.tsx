'use client';

import Link from 'next/link';
import { CTA_CATALOG, ctaGuideHref } from './ctaCatalog';
import { CTA_THUMBS } from './CtaThumbs';
import { GuideHeader } from './GuideHeader';

export default function CTAGuide() {
  return (
    <div>
      <GuideHeader
        title="CTA"
        description="하단 고정(CTA · Bottom)과 플로팅(CTA · Floating) 액션 컴포넌트 모음입니다. 카드를 클릭하면 타입별 상세 가이드로 이동합니다."
        badge="Stable"
        tags={['Action', 'Bottom', 'Floating', 'Hub']}
      />

      <div className="h-px mb-10" style={{ backgroundColor: 'var(--bg600)' }} />

      <div className="grid gap-4 sm:grid-cols-2">
        {CTA_CATALOG.map((item) => (
          <Link
            key={item.thumbKey}
            href={ctaGuideHref(item)}
            className="group overflow-hidden rounded-xl border transition-all hover:border-[var(--primary40)] hover:shadow-[0_8px_24px_rgba(124,92,252,0.12)]"
            style={{ borderColor: 'var(--bg500)', background: 'var(--bg900)' }}
          >
            <div className="overflow-hidden" style={{ height: 130, background: 'var(--bg800)' }}>
              {CTA_THUMBS[item.thumbKey]}
            </div>
            <div className="border-t px-4 py-3" style={{ borderColor: 'var(--bg600)' }}>
              <p className="text-[14px] font-semibold transition-colors group-hover:text-[var(--primary)]" style={{ color: 'var(--wh100)' }}>
                {item.label}
              </p>
              <p className="mt-1 text-[13px] leading-relaxed" style={{ color: 'var(--bg300)' }}>
                {item.description}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
