export interface CtaCatalogItem {
  label: string;
  guide: string;
  hash: string;
  thumbKey: string;
  description: string;
}

export const CTA_CATALOG: CtaCatalogItem[] = [
  {
    label: 'CTA · Bottom',
    guide: 'bottom-cta',
    hash: '',
    thumbKey: 'bottom',
    description: '페이지·플로우 하단 고정 액션. disable / enabled / Skip / 2-button 변형.',
  },
  {
    label: 'CTA · Floating · Gradient · Dark Pill',
    guide: 'floating-cta',
    hash: '#gradient-dark-pill',
    thumbKey: 'float-grad',
    description: '그라데이션 테두리 다크 필 — 시험 선택 + Primary 액션.',
  },
  {
    label: 'CTA · Floating · Gradient · Multi Action',
    guide: 'floating-cta',
    hash: '#gradient-multi',
    thumbKey: 'float-multi',
    description: '다크 필 + 삭제·수정·PDF·공유 등 멀티 액션.',
  },
  {
    label: 'CTA · Floating · White',
    guide: 'floating-cta',
    hash: '#white',
    thumbKey: 'float-white',
    description: '흰색 플로팅 툴바 — 일괄 등록 등 보조 액션.',
  },
];

export function isCtaGuide(guide: string | null): boolean {
  if (!guide) return false;
  return guide === 'cta' || guide === 'bottom-cta' || guide === 'floating-cta';
}

export function ctaGuideHref(item: Pick<CtaCatalogItem, 'guide' | 'hash'>): string {
  return `/design?guide=${item.guide}${item.hash}`;
}
