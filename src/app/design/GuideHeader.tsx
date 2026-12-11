import { type ReactNode } from 'react';

export interface GuideHeaderProps {
  /** 컴포넌트 영문 이름 — 브레드크럼 + H1에 사용 */
  title: string;
  /** 한글 설명 */
  description: string;
  /** 영문 요약 태그 (예: 'Interactive', 'Form', 'Overlay') */
  tags?: string[];
  /** 상태 배지 — 기본 'Stable' */
  badge?: string | null;
  /** 헤더 하단에 추가로 붙일 콘텐츠 (예: import 스니펫) */
  children?: ReactNode;
}

export function GuideHeader({ title, description, tags = [], badge = 'Stable', children }: GuideHeaderProps) {
  return (
    <div className="mb-10">

      <div className="mb-3 flex items-center gap-3">
        <h1 className="text-[32px] font-bold tracking-tight" style={{ color: 'var(--wh100)' }}>
          {title}
        </h1>
      </div>

      <p className="w-full text-[15px] leading-7" style={{ color: 'var(--bg100)' }}>
        {description}
      </p>


      {children}
    </div>
  );
}

export default GuideHeader;
