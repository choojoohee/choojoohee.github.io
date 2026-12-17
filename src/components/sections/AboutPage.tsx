"use client";

import { useState } from "react";
import CareerCatalog from "@/components/sections/CareerCatalog";
import CoverLetter from "@/components/sections/CoverLetter";

/**
 * About — 에디토리얼 넘버드 리스트 (GNB About). 반응형.
 * 1 경력 · 2 자기소개서 · 3 다운로드.
 */

const RESUME_PDF = `/${encodeURIComponent("추주희이력서,자소서_2024.pdf")}`;

// 데스크톱 그리드 (번호 | 섹션 | 디테일). 모바일은 블록 스택.
const DESKTOP_ROW = "sm:grid sm:grid-cols-[56px_minmax(0,1fr)_380px] sm:items-center sm:gap-6";
const TITLE =
  "block pl-4 text-[clamp(38px,11vw,56px)] font-extrabold leading-[0.95] tracking-[-0.02em] text-neutral-900 transition-colors group-hover:text-[color:var(--primary)] sm:pl-0 sm:text-[clamp(56px,9vw,132px)] sm:leading-[0.9]";

const INTRO_2 = [
  "디자인과 개발, 그 경계에서 가능성을 넓히다",
  "이투스 AI 융합 연구소 최초 디자이너로 합류해 디자인 전반 주도",
  "데이터에서 문제를 발견하고, 사용자 경험을 개선하다",
];

export default function AboutPage() {
  const [view, setView] = useState<"list" | "career" | "intro">("list");

  if (view === "career") return <CareerCatalog onBack={() => setView("list")} />;
  if (view === "intro") return <CoverLetter onBack={() => setView("list")} />;

  return (
    <div className="h-full w-full overflow-y-auto" style={{ backgroundColor: "#F3F3F3" }}>
      <div className="flex min-h-full w-full flex-col px-6 pt-10 pb-8 sm:px-14 sm:pt-12">
        {/* 리스트 — 하단에 붙임 */}
        <div className="mt-auto pt-10">
          {/* 컬럼 라벨 (데스크톱만) */}
          <div className="hidden text-[10px] uppercase tracking-[0.18em] text-neutral-400 sm:grid sm:grid-cols-[56px_minmax(0,1fr)_380px] sm:gap-6">
            <span>No.</span>
            <span>Section</span>
            <span>Detail</span>
          </div>

          <ul className="mt-3 border-t border-neutral-900/80">
            <Row n="1" title="경력" bullets={["5년+의 디자인 경력", "출판 · 교육 · AI 프로덕트", "과장 / 이투스 AI융합연구소"]} onClick={() => setView("career")} />
            <Row n="2" title="자기소개서" bullets={INTRO_2} onClick={() => setView("intro")} />

            {/* 3. 다운로드 */}
            <li className="border-b border-neutral-300">
              <div className={`w-full py-5 sm:py-6 ${DESKTOP_ROW}`}>
                <span className="hidden text-[24px] font-light text-neutral-300 sm:block">3</span>
                <span className={`${TITLE} group-hover:text-neutral-900`}>다운로드</span>
                <div className="mt-3 flex flex-col items-start gap-2 pl-4 sm:mt-0 sm:flex-row sm:items-center sm:gap-2.5 sm:pl-0">
                  <DownloadBtn href={RESUME_PDF} label="이력서" />
                  <DownloadBtn href={RESUME_PDF} label="자기소개서" />
                </div>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

function Row({ n, title, bullets, onClick }: { n: string; title: string; bullets: string[]; onClick: () => void }) {
  return (
    <li className="border-b border-neutral-300">
      <button type="button" onClick={onClick} className={`group w-full py-5 text-left sm:py-6 ${DESKTOP_ROW}`}>
        <span className="hidden text-[24px] font-light text-neutral-300 sm:block">{n}</span>
        <span className={TITLE}>{title}</span>
        {/* 디테일: 모바일은 첫 줄만(축약), 데스크톱은 전부 */}
        <span className="mt-3 block space-y-1 pl-4 text-[13px] leading-relaxed text-neutral-500 sm:mt-0 sm:space-y-1.5 sm:pl-0">
          <span className="block whitespace-nowrap">· {bullets[0]}</span>
          {bullets.slice(1).map((b, i) => (
            <span key={i} className="hidden whitespace-nowrap sm:block">· {b}</span>
          ))}
        </span>
      </button>
    </li>
  );
}

function DownloadBtn({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      download
      className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-neutral-900 px-4 py-2 text-[12px] font-medium text-white transition-colors hover:bg-[#D4F94B] hover:text-neutral-900 sm:px-5 sm:py-2.5 sm:text-[13px]"
    >
      {label}
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <line x1="12" y1="5" x2="12" y2="19" />
        <polyline points="6 13 12 19 18 13" />
      </svg>
    </a>
  );
}
