"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";

/**
 * 포트폴리오 메인 — AI 에이전트 입구 (Fons Mans "Everyday" 레이아웃 참고).
 * 로고(좌상) · GNB(우상) · 중앙 다크 카드 입력 · 푸터 퀵메뉴(좌하).
 * 루트(/) 와 /main 에서 공용으로 렌더. 제출/메뉴 동작은 다음 단계에서 연결.
 */

const BG = "#efeeec";
const CARD = "#272727";
const ORANGE = "#F1551F";

const PROMPTS = [
  "정시 Pick은 어떻게 0에서 만들었나요?",
  "데이터로 이탈률을 어떻게 줄였나요?",
  "브랜드를 처음부터 만든 과정이 궁금해요.",
  "디자이너인데 코드도 직접 짜나요?",
  "가장 자신 있는 작업은 무엇인가요?",
];

const MENU = [
  { label: "Books", hint: "도서·동화책 작업" },
  { label: "Branding", hint: "로고·브랜드 0→1" },
  { label: "Data", hint: "데이터 기반 디벨롭" },
  { label: "Ideation", hint: "아이디어 도출" },
  { label: "Reviews", hint: "주변 평가·소개" },
  { label: "Sound", hint: "음성·음악" },
  { label: "Character", hint: "캐릭터 작업" },
  { label: "Motion", hint: "숏츠·영상" },
  { label: "Code", hint: "코드까지" },
];

export default function PortfolioMain() {
  const [query, setQuery] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const q = query.trim();
    if (!q) return;
    // TODO: 다음 단계 — 질문을 에이전트로 보내 작업을 UI로 렌더
    console.log("ask:", q);
  }

  return (
    <div
      className="min-h-screen w-full flex flex-col"
      style={{ backgroundColor: BG, color: "#1a1a1a" }}
    >
      <header className="flex items-center justify-between px-8 sm:px-12 py-7">
        <a href="/" className="text-[17px] font-semibold tracking-tight">
          Choojoohee
        </a>
        <nav className="flex items-center gap-7 text-[15px] text-neutral-500">
          {[
            { label: "About", href: "#about" },
            { label: "Work", href: "#work" },
            { label: "Contact", href: "#contact" },
          ].map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="transition-colors hover:text-neutral-900"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </header>

      <main className="flex-1 flex items-center justify-center px-6">
        <form onSubmit={handleSubmit} className="w-full max-w-[560px]">
          <div
            className="rounded-[26px] px-6 pt-6 pb-4 shadow-[0_12px_40px_rgba(0,0,0,0.18)]"
            style={{ backgroundColor: CARD }}
          >
            <div className="relative min-h-[132px]">
              {query === "" && <Typewriter phrases={PROMPTS} />}
              <textarea
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                rows={3}
                aria-label="질문 입력"
                className="relative w-full resize-none bg-transparent text-[22px] leading-[1.45] font-medium text-neutral-100 outline-none placeholder:text-transparent"
                style={{ caretColor: ORANGE }}
              />
            </div>

            <div className="mt-2 flex items-center justify-between">
              <div className="flex items-center gap-2 text-[15px] text-neutral-400">
                <TranslateIcon className="h-[18px] w-[18px]" />
                <span>한국어</span>
              </div>
              <button
                type="submit"
                aria-label="보내기"
                className="flex h-11 w-11 items-center justify-center rounded-full text-white transition active:scale-95"
                style={{ backgroundColor: ORANGE }}
              >
                <ArrowUpIcon className="h-5 w-5" />
              </button>
            </div>
          </div>
          <p className="mt-3 text-center text-[13px] text-neutral-400">
            Ask the portfolio
          </p>
        </form>
      </main>

      <footer className="px-8 sm:px-12 pb-8 pt-4">
        <p className="mb-3 text-[12px] uppercase tracking-[0.12em] text-neutral-400">
          Explore
        </p>
        <ul className="flex flex-wrap gap-x-6 gap-y-2.5 text-[15px]">
          {MENU.map((m) => (
            <li key={m.label}>
              <button
                type="button"
                title={m.hint}
                onClick={() => {
                  // TODO: 각 메뉴 → 해당 작업 UI로 이동
                  console.log("menu:", m.label);
                }}
                className="text-neutral-600 underline-offset-4 transition-colors hover:text-neutral-900 hover:underline"
              >
                {m.label}
              </button>
            </li>
          ))}
        </ul>
      </footer>
    </div>
  );
}

function Typewriter({ phrases }: { phrases: string[] }) {
  const [text, setText] = useState("");
  const idx = useRef(0);
  const del = useRef(false);

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;
    const tick = () => {
      const full = phrases[idx.current % phrases.length];
      const next = del.current
        ? full.slice(0, Math.max(0, text.length - 1))
        : full.slice(0, text.length + 1);
      setText(next);

      let delay = del.current ? 40 : 65;
      if (!del.current && next === full) {
        del.current = true;
        delay = 1600;
      } else if (del.current && next === "") {
        del.current = false;
        idx.current += 1;
        delay = 350;
      }
      timeout = setTimeout(tick, delay);
    };
    timeout = setTimeout(tick, 400);
    return () => clearTimeout(timeout);
  }, [text, phrases]);

  return (
    <div className="pointer-events-none absolute inset-0 text-[22px] leading-[1.45] font-medium text-neutral-500">
      {text}
      <span
        className="ml-0.5 inline-block w-[2px] animate-pulse align-middle"
        style={{ height: "1.1em", backgroundColor: ORANGE }}
      />
    </div>
  );
}

function TranslateIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 5h7" /><path d="M7.5 5v2c0 2.8-2 5-4 6" /><path d="M5 9c0 1.5 2 3.5 5 4.5" />
      <path d="M13 19l4-9 4 9" /><path d="M14.5 16h5" />
    </svg>
  );
}

function ArrowUpIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="12" y1="19" x2="12" y2="5" /><polyline points="6 11 12 5 18 11" />
    </svg>
  );
}
