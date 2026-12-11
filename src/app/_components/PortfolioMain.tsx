"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import FullscreenPanel from "@/components/FullscreenPanel";
import BooksShelf from "@/components/BooksShelf";
import ProcessBoard from "@/components/ProcessBoard";
import AboutView from "@/components/AboutView";
import IntroSplash from "@/components/IntroSplash";
import ExploreMenu from "@/components/ExploreMenu";

// 검색어 → 해당 UI 자동 라우팅 (AI처럼)
const ROUTES: { menu: string; kw: string[] }[] = [
  { menu: "Books", kw: ["출판", "책", "도서", "동화", "북", "book", "editorial"] },
  { menu: "Branding", kw: ["브랜드", "브랜딩", "로고", "아이덴티티", "brand", "logo", "identity"] },
  { menu: "Data", kw: ["데이터", "정량", "지표", "분석", "data"] },
  { menu: "Ideation", kw: ["아이디어", "발상", "idea", "ideation"] },
  { menu: "Reviews", kw: ["후기", "평가", "추천사", "review"] },
  { menu: "Sound", kw: ["음성", "음악", "사운드", "sound", "voice", "music"] },
  { menu: "Character", kw: ["캐릭터", "큐피", "character"] },
  { menu: "Motion", kw: ["영상", "숏츠", "모션", "비디오", "motion", "video"] },
  { menu: "Code", kw: ["코드", "개발", "프론트", "code", "dev"] },
  { menu: "Promotion", kw: ["프로모션", "캠페인", "promotion", "campaign"] },
  { menu: "About", kw: ["소개", "이력", "자기소개", "about", "resume", "나에"] },
];

function routeQuery(q: string): string | null {
  const s = q.trim().toLowerCase();
  if (!s) return null;
  for (const r of ROUTES) {
    if (r.kw.some((k) => s.includes(k.toLowerCase()))) return r.menu;
  }
  return null;
}

/**
 * 포트폴리오 메인 — AI 에이전트 입구 (Fons Mans "Everyday" 레이아웃 참고).
 * 로고(좌상) · GNB(우상) · 중앙 다크 카드 입력 · 푸터 퀵메뉴(좌하).
 * 루트(/) 와 /main 에서 공용으로 렌더. 제출/메뉴 동작은 다음 단계에서 연결.
 */

const BG = "#F3F3F3";
const CARD = "#272727";
const PRIMARY = "#D4F94B"; // 주색 (라임)
const SECONDARY = "#4241F9"; // 보조색 (블루)

const PROMPTS = [
  "정시 Pick은 어떻게 0에서 만들었나요?",
  "데이터로 이탈률을 어떻게 줄였나요?",
  "브랜드를 처음부터 만든 과정이 궁금해요.",
  "디자이너인데 코드도 직접 짜나요?",
  "가장 자신 있는 작업은 무엇인가요?",
];

const MENU: { label: string; hint: string; href?: string }[] = [
  { label: "Books", hint: "도서·동화책 작업" },
  { label: "Branding", hint: "로고·브랜드 0→1" },
  { label: "Data", hint: "데이터 기반 디벨롭" },
  { label: "Ideation", hint: "아이디어 도출" },
  { label: "Reviews", hint: "주변 평가·소개" },
  { label: "Sound", hint: "음성·음악" },
  { label: "Character", hint: "캐릭터 작업" },
  { label: "Motion", hint: "숏츠·영상" },
  { label: "Code", hint: "코드까지" },
  { label: "Promotion", hint: "프로모션·캠페인" },
  // 피그마 링크는 추후 href에 추가 (예: href: "https://figma.com/...")
  { label: "Figma", hint: "피그마 파일/프로토타입 링크" },
];

export default function PortfolioMain() {
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [panelQuery, setPanelQuery] = useState("");

  // 첫 진입 스플래시: null=판단 전, true=표시, false=숨김 (최초 1회만)
  // 인트로: 새로고침/첫 로드마다 실행 (ChooJoohee → 감성문구 → 메인)
  const [intro, setIntro] = useState(true);
  function finishIntro() {
    setIntro(false);
  }

  // 브라우저 뒤로가기 연동 — 메뉴 열기=pushState, 뒤로가기=이전 상태로
  useEffect(() => {
    window.history.replaceState({ menu: null }, "");
    const onPop = (e: PopStateEvent) => {
      setActiveMenu((e.state && e.state.menu) ?? null);
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  function openMenu(label: string) {
    setPanelQuery("");
    setActiveMenu(label);
    window.history.pushState({ menu: label }, "");
  }

  function closePanel() {
    // X → 재로드/인트로 없이 즉시 메인으로 (상태만 닫음)
    setActiveMenu(null);
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const q = query.trim();
    if (!q) return;
    const label = routeQuery(q); // AI처럼 검색어에 맞는 UI 열기
    if (label) openMenu(label);
  }

  return (
    <div
      className="min-h-screen w-full flex flex-col"
      style={{ backgroundColor: BG, color: "#1a1a1a" }}
    >
      <header className="flex items-center justify-between px-8 sm:px-12 py-7">
        <a href="/" aria-label="Choojoohee" className="inline-block">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.svg" alt="Choojoohee" className="h-6 w-auto select-none" />
        </a>
        <nav className="flex items-center gap-7 text-[15px] text-neutral-500">
          {["About", "Work", "Contact"].map((label) => (
            <button
              key={label}
              type="button"
              onClick={() => openMenu(label)}
              className="transition-colors hover:text-neutral-900"
            >
              {label}
            </button>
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
              {query === "" && !focused && <Typewriter phrases={PROMPTS} />}
              <textarea
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onFocus={() => setFocused(true)}
                onBlur={() => setFocused(false)}
                onKeyDown={(e) => {
                  if (e.key !== "Enter" || e.shiftKey || e.nativeEvent.isComposing) return;
                  e.preventDefault();
                  e.currentTarget.form?.requestSubmit();
                }}
                rows={3}
                aria-label="질문 입력"
                className="relative w-full resize-none bg-transparent text-[22px] leading-[1.45] font-medium text-neutral-100 outline-none placeholder:text-transparent"
                style={{ caretColor: PRIMARY }}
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
                className="flex h-11 w-11 items-center justify-center rounded-full text-neutral-900 transition hover:brightness-95 active:scale-95"
                style={{ backgroundColor: PRIMARY }}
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
        <ExploreMenu items={MENU} onOpen={openMenu} secondary={SECONDARY} />
      </footer>

      {/* 메뉴/검색 결과 — 전체화면 오버레이 (하단 글래스 검색+닫기) */}
      <FullscreenPanel
        open={activeMenu !== null}
        onClose={closePanel}
        query={panelQuery}
        onQueryChange={setPanelQuery}
        onSubmit={(q) => {
          const label = routeQuery(q);
          if (label) openMenu(label);
        }}
        searchPlaceholder="포트폴리오 검색..."
        bare={activeMenu === "Branding" || activeMenu === "Work"}
      >
        {activeMenu === "Books" ? (
          <BooksShelf query={panelQuery} />
        ) : activeMenu === "Branding" ? (
          <ProcessBoard />
        ) : activeMenu === "Work" ? (
          <AboutView onOpen={openMenu} />
        ) : (
          <div className="flex min-h-full items-center justify-center">
            <p className="text-[15px] text-neutral-400">{activeMenu} — 준비 중입니다.</p>
          </div>
        )}
      </FullscreenPanel>

      {/* 인트로 스플래시 — 새로고침/첫 로드마다 */}
      {intro && <IntroSplash onDone={finishIntro} />}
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

      let delay = del.current ? 7 : 12;
      if (!del.current && next === full) {
        del.current = true;
        delay = 850; // 다 치고 잠깐 멈췄다 빠짐
      } else if (del.current && next === "") {
        del.current = false;
        idx.current += 1;
        delay = 120;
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
        style={{ height: "1.1em", backgroundColor: PRIMARY }}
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
