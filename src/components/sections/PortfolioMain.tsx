"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { Footer } from "@/components/layout/Footer";
import { Gnb } from "@/components/layout/Gnb";
import AboutView from "@/components/sections/AboutView";
import AboutPage from "@/components/sections/AboutPage";
import BooksShelf from "@/components/sections/BooksShelf";
import ProcessBoard from "@/components/sections/ProcessBoard";
import IntroSplash from "@/components/motion/IntroSplash";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import FullscreenPanel from "@/components/ui/FullscreenPanel";
import ChatThread, { type ChatMessage } from "@/components/sections/ChatThread";
import { profile } from "@/data/profile";
import { matchMenu } from "@/features/search/matchMenu";
import { answer, type Project } from "@/lib/answerEngine";
import { useOverlayHistory } from "@/hooks/useOverlayHistory";
import { gnb, explore } from "@/data/navigation";

// 메뉴 ↔ URL 해시(slug) 매핑 (예: About ↔ #about)
const MENU_LABELS = [...gnb.map((g) => g.label), ...explore.map((e) => e.label)];
const slugOf = (label: string) => label.toLowerCase();
const menuFromSlug = (slug: string) => MENU_LABELS.find((l) => l.toLowerCase() === slug) ?? null;

/**
 * 포트폴리오 메인 — AI 에이전트 입구.
 * 로고(좌상) · GNB(우상) · 중앙 다크 카드 입력 · 푸터 퀵메뉴(좌하).
 */

export default function PortfolioMain() {
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [panelQuery, setPanelQuery] = useState("");

  // AI 에이전트 챗 (자체 검색 — OpenAI 없이 로컬 매칭)
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const chatBottom = useRef<HTMLDivElement>(null);
  useEffect(() => {
    chatBottom.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // 첫 진입 스플래시: null=판단 전, true=표시, false=숨김 (최초 1회만)
  // 인트로: 새로고침/첫 로드마다 실행 (ChooJoohee → 감성문구 → 메인)
  const [intro, setIntro] = useState(true);
  function finishIntro() {
    setIntro(false);
  }

  useOverlayHistory(setActiveMenu, menuFromSlug);

  function openMenu(label: string) {
    setPanelQuery("");
    // URL 해시로 위치 표시 (…/#about). pushState라 새로고침 없음.
    window.history.pushState({ menu: label }, "", `#${slugOf(label)}`);
    setActiveMenu(label);
  }

  function closePanel() {
    // X → 재로드/인트로 없이 즉시 메인으로. 해시 제거해 URL도 기본으로.
    window.history.pushState({ menu: null }, "", window.location.pathname + window.location.search);
    setActiveMenu(null);
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const q = query.trim();
    if (!q) return;
    setQuery("");
    setMessages((m) => [...m, { role: "user", text: q }, { role: "typing" }]);
    const reply = answer(q);
    window.setTimeout(() => {
      setMessages((m) => [...m.filter((x) => x.role !== "typing"), { role: "bot", text: reply.text, cards: reply.cards }]);
    }, 650);
  }

  function onCard(p: Project) {
    if (p.menu) openMenu(p.menu);
  }

  // About/Work/Contact(= GNB 메뉴)일 땐 상단 GNB 노출 + 검색창·X 숨김
  const isGnbMenu = activeMenu != null && gnb.some((g) => g.label === activeMenu);

  return (
    <div
      className="min-h-screen w-full flex flex-col"
      style={{ backgroundColor: "var(--bg-page)", color: "var(--ink)" }}
    >
      <Gnb onOpen={openMenu} active={activeMenu} />

      <main className="flex-1 flex items-center justify-center px-6">
        <div className="w-full max-w-[560px]">
          {messages.length > 0 && (
            <ChatThread messages={messages} onCard={onCard} bottomRef={chatBottom} />
          )}
          <form onSubmit={handleSubmit} className="w-full">
          <Card>
            <div className="relative min-h-[132px]">
              {query === "" && !focused && <Typewriter phrases={profile.prompts} />}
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
                style={{ caretColor: "var(--primary)" }}
              />
            </div>

            <div className="mt-2 flex items-center justify-between">
              <div className="flex items-center gap-2 text-[15px] text-neutral-400">
                <TranslateIcon className="h-[18px] w-[18px]" />
                <span>한국어</span>
              </div>
              <Button type="submit" aria-label="보내기">
                <ArrowUpIcon className="h-5 w-5" />
              </Button>
            </div>
          </Card>
          {messages.length === 0 && (
            <p className="mt-3 text-center text-[13px] text-neutral-400">Ask the portfolio</p>
          )}
          </form>
        </div>
      </main>

      <Footer onOpen={openMenu} />

      {/* 메뉴/검색 결과 — 전체화면 오버레이 (하단 글래스 검색+닫기) */}
      <FullscreenPanel
        open={activeMenu !== null}
        onClose={closePanel}
        query={panelQuery}
        onQueryChange={setPanelQuery}
        onSubmit={(q) => {
          const label = matchMenu(q);
          if (label) openMenu(label);
        }}
        searchPlaceholder="포트폴리오 검색..."
        bare={activeMenu === "Branding" || activeMenu === "Work" || activeMenu === "About"}
        header={isGnbMenu ? <Gnb onOpen={openMenu} active={activeMenu} /> : undefined}
        showControls={!isGnbMenu}
      >
        {activeMenu === "Books" ? (
          <BooksShelf query={panelQuery} />
        ) : activeMenu === "Branding" ? (
          <ProcessBoard />
        ) : activeMenu === "Work" ? (
          <AboutView onOpen={openMenu} />
        ) : activeMenu === "About" ? (
          <AboutPage />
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
        style={{ height: "1.1em", backgroundColor: "var(--primary)" }}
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
