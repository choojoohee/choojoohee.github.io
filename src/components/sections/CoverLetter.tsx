"use client";

import { useEffect, useState } from "react";
import { COVER_LETTER } from "@/data/coverLetter";

/** 스크롤이 지나면 형광펜이 그어질 문장. 본문 문자열과 정확히 같아야 한다. */
const HIGHLIGHTS = [
  "HTML과 CSS의 기초부터 시작해 웹의 구조와 동작 원리를 익혔고, 조직의 필요에 따라 Next.js 기반의 프론트엔드 개발까지 업무 영역을 확장했습니다. 그 결과 별도의 프론트엔드 개발자 채용을 검토했던 업무까지 직접 담당할 수 있는 역량을 갖추게 되었습니다.",
  "그러나 배우고자 하는 마음을 놓지 않으면 어느 순간 그것을 해내고 있는 자신을 발견할 수 있다는 믿음이 있었습니다.",
  "업무 범위 또한 UI/UX 설계와 프론트엔드 구현을 넘어 Git 기반의 형상관리 및 개발 협업, 프론트엔드 QA, CI/CD 파이프라인을 통한 개발 서버 배포까지 확장되었습니다.",
  "이제는 기술적 제약 앞에서 아이디어를 포기하기보다, 그것을 어떻게 실현할 수 있을지 고민합니다.",
];

function splitHighlights(text: string): { text: string; mark: boolean }[] {
  const hits = HIGHLIGHTS.map((phrase) => ({ phrase, at: text.indexOf(phrase) }))
    .filter((hit) => hit.at >= 0)
    .sort((a, b) => a.at - b.at);

  const parts: { text: string; mark: boolean }[] = [];
  let cursor = 0;
  for (const { phrase, at } of hits) {
    if (at < cursor) continue;
    if (at > cursor) parts.push({ text: text.slice(cursor, at), mark: false });
    parts.push({ text: phrase, mark: true });
    cursor = at + phrase.length;
  }
  if (cursor < text.length) parts.push({ text: text.slice(cursor), mark: false });
  return parts;
}

function ScrollMark({
  children,
  root,
}: {
  children: string;
  root: HTMLElement | null;
}) {
  const [node, setNode] = useState<HTMLElement | null>(null);
  const [drawn, setDrawn] = useState(false);

  useEffect(() => {
    if (!node || drawn) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        setDrawn(true);
        observer.disconnect();
      },
      { root, rootMargin: "0px 0px -28% 0px", threshold: 0 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [node, root, drawn]);

  return (
    <mark ref={setNode} className={drawn ? "scroll-mark is-drawn" : "scroll-mark"}>
      {children}
    </mark>
  );
}

function MarkedParagraph({ text, root }: { text: string; root: HTMLElement | null }) {
  const parts = splitHighlights(text);
  return (
    <p>
      {parts.map((part, i) =>
        part.mark ? (
          <ScrollMark key={i} root={root}>
            {part.text}
          </ScrollMark>
        ) : (
          <span key={i}>{part.text}</span>
        ),
      )}
    </p>
  );
}

/**
 * 자기소개서 — 좌(제목) / 우(내용) 에디토리얼 레이아웃. 제목은 스크롤 시 고정.
 */
export default function CoverLetter({ onBack }: { onBack: () => void }) {
  const [scroller, setScroller] = useState<HTMLDivElement | null>(null);

  return (
    <div ref={setScroller} className="h-full w-full overflow-y-auto" style={{ backgroundColor: "#F3F3F3" }}>
      <div className="w-full px-8 pb-40 pt-14 sm:px-14">
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={onBack}
            className="text-[13px] text-neutral-500 transition-colors hover:text-neutral-900"
          >
            ← About
          </button>
          <span className="text-[11px] uppercase tracking-[0.2em] text-neutral-400">Cover Letter</span>
        </div>

        <h2 className="mt-6 text-[clamp(32px,5vw,56px)] font-extrabold tracking-[-0.02em] text-neutral-900">자기소개서</h2>

        <div className="mt-8">
          {COVER_LETTER.map((s, i) => (
            <section
              key={i}
              className="grid gap-5 border-t border-neutral-300 py-12 md:grid-cols-[minmax(0,360px)_1fr] md:gap-16"
            >
              <h3 className="text-[clamp(21px,2.3vw,32px)] font-bold leading-[1.28] tracking-[-0.01em] text-neutral-900 md:sticky md:top-10 md:self-start">
                {s.title}
              </h3>
              <div className="space-y-5 text-[16px] leading-[1.95] text-neutral-600">
                {s.paras.map((p, j) => (
                  <MarkedParagraph key={j} text={p} root={scroller} />
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
