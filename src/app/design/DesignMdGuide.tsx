'use client';

import { GuideHeader } from './GuideHeader';
import { MarkdownLite } from './MarkdownLite';
import { DESIGN_MD } from './designMdContent';

export default function DesignMdGuide() {
  return (
    <div>
      <GuideHeader
        title="Design.md"
        description="이 프로젝트의 디자인 시스템·구현 규칙 원문입니다 (docs/DESIGN.md). 색상 하드코딩 금지, Figma 픽셀 값 그대로 사용 등 팀 전체가 따르는 규칙을 담고 있습니다."
        badge={null}
        tags={['Docs', 'Rules', 'Source of Truth']}
      />

      <div
        className="rounded-xl border p-6 lg:p-8"
        style={{ borderColor: 'var(--bg600)', background: 'var(--bg900)' }}
      >
        <MarkdownLite text={DESIGN_MD} />
      </div>
    </div>
  );
}
