'use client';

import { ReactNode, useState } from 'react';
import { Maximize2, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { CodeBlock } from './CodeBlock';

export interface GuideSectionProps {
  /** 탭 바 좌측에 표시되는 짧은 라벨 (예: "Variant", "Size") */
  title?: string;
  /** @deprecated 더 이상 렌더링되지 않습니다 — 상위 GuideHeader에 설명을 작성하세요. */
  description?: string;
  preview: ReactNode;
  code: string;
  language?: string;
  tabBarBackground?: string;
  previewClassName?: string;
  /** @deprecated 프리뷰는 항상 스크롤 가능합니다 */
  previewOverflowVisible?: boolean;
  /** 전체보기 클릭 시 기본(프리뷰 확대 모달) 대신 실행할 커스텀 동작 — 실제 화면 오버레이 연결용 */
  onFullView?: () => void;
}

export function GuideSection({
  title,
  preview,
  code,
  language = 'tsx',
  tabBarBackground = '#000',
  previewClassName,
  onFullView,
}: GuideSectionProps) {
  const [tab, setTab] = useState<'preview' | 'code'>('preview');
  const [fullView, setFullView] = useState(false);

  const openFullView = () => {
    if (onFullView) onFullView();
    else setFullView(true);
  };

  return (
    <section className="mb-10">
      <div className="overflow-hidden rounded-xl border" style={{ borderColor: 'var(--bg500)' }}>
        <div
          className="flex items-center justify-between border-b pr-2"
          style={{ borderColor: 'var(--bg600)', background: tabBarBackground }}
        >
          <div className="flex items-center">
            {(['preview', 'code'] as const).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setTab(key)}
                className={cn(
                  'px-4 py-2.5 text-xs font-semibold uppercase tracking-wider transition-colors',
                  tab === key ? 'text-[var(--primary)]' : 'text-[var(--bg300)] hover:text-[var(--bg100)]',
                )}
                style={tab === key ? { background: 'var(--primary10)' } : undefined}
              >
                {key === 'preview' ? 'Preview' : 'Code'}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={openFullView}
            title="전체보기 — 실제 화면 크기로 확인"
            className="flex size-7 shrink-0 items-center justify-center rounded-md transition-colors hover:bg-white/10"
            style={{ color: 'white' }}
          >
            <Maximize2 size={14} />
          </button>
        </div>

        {tab === 'preview' ? (
          <div
            className={cn('flex w-full flex-wrap items-center justify-center gap-4 p-8', previewClassName)}
            style={{
              backgroundColor: 'var(--bg)',
              backgroundSize: '20px auto',
              overflow: 'auto',
            }}
          >
            {preview}
          </div>
        ) : (
          <CodeBlock code={code} language={language} />
        )}
      </div>

      {fullView && (
        <div
          className="fixed inset-0 z-[400] flex flex-col"
          style={{ background: 'rgba(10,10,12,0.92)', backdropFilter: 'blur(6px)' }}
          onClick={() => setFullView(false)}
        >
          <div
            className="flex h-14 shrink-0 items-center justify-between px-6"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="text-sm font-semibold" style={{ color: 'var(--wh90)' }}>
              {title ?? '전체보기'}
            </span>
            <button
              type="button"
              onClick={() => setFullView(false)}
              className="flex size-9 items-center justify-center rounded-full transition-colors hover:bg-white/10"
              style={{ color: 'var(--wh70)' }}
            >
              <X size={18} />
            </button>
          </div>
          <div
            className="flex min-h-0 flex-1 items-center justify-center overflow-auto p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex w-full flex-wrap items-center justify-center gap-6">{preview}</div>
          </div>
        </div>
      )}
    </section>
  );
}
