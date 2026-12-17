"use client";

import { useEffect, useState, type ReactNode } from "react";

/**
 * 전체화면 오버레이 — 메뉴/검색 결과는 전부 이 셸 안에서 전체화면으로 뜬다.
 * 하단에 애플 글래스 스타일 검색 인풋 + 닫기 버튼(전제조건).
 */
export default function FullscreenPanel({
  open,
  onClose,
  query,
  onQueryChange,
  onSubmit,
  searchPlaceholder = "포트폴리오 검색...",
  bare = false,
  header,
  showControls = true,
  children,
}: {
  open: boolean;
  onClose: (viaButton?: boolean) => void;
  query: string;
  onQueryChange: (v: string) => void;
  onSubmit?: (q: string) => void;
  searchPlaceholder?: string;
  bare?: boolean; // true면 스크롤 없이 패널을 꽉 채움(캔버스/보드용)
  header?: ReactNode; // 상단 영역(예: GNB)
  showControls?: boolean; // false면 하단 검색창·우상단 X 숨김
  children: ReactNode;
}) {
  const [mounted, setMounted] = useState(false);

  // 진입 트랜지션 + body 스크롤 잠금 + ESC 닫기
  useEffect(() => {
    if (!open) {
      setMounted(false);
      return;
    }
    const raf = requestAnimationFrame(() => setMounted(true));
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose(false);
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className={`fixed inset-0 z-50 transition-opacity duration-300 ${
        mounted ? "opacity-100" : "opacity-0"
      }`}
      style={{ backgroundColor: "#F3F3F3" }}
      role="dialog"
      aria-modal="true"
    >
      {/* 콘텐츠 영역 (상단 header + 본문) */}
      <div className="absolute inset-0 flex flex-col overflow-hidden">
        {header}
        {bare ? (
          <div className="relative min-h-0 flex-1 overflow-hidden">{children}</div>
        ) : (
          <div
            className={`min-h-0 flex-1 overflow-y-auto pb-32 transition-transform duration-300 ${
              mounted ? "translate-y-0" : "translate-y-3"
            }`}
          >
            {children}
          </div>
        )}
      </div>

      {/* 우측 상단: 닫기 */}
      {showControls && (
        <button
          type="button"
          onClick={() => onClose(true)}
          aria-label="닫기"
          className="absolute right-6 top-6 z-20 flex h-12 w-12 items-center justify-center rounded-full border border-white/60 bg-white/30 text-neutral-700 shadow-[0_8px_32px_rgba(0,0,0,0.12)] backdrop-blur-2xl transition hover:bg-white/50 active:scale-95"
          style={{ WebkitBackdropFilter: "blur(24px)" }}
        >
          <CloseIcon className="h-5 w-5" />
        </button>
      )}

      {/* 하단: 애플 글래스 검색 인풋 */}
      {showControls && (
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-center px-4 pb-6">
        <div className="pointer-events-auto flex items-center gap-2.5">
          {/* 글래스 검색 인풋 */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              onSubmit?.(query);
            }}
            className="flex h-14 w-[min(76vw,560px)] items-center gap-3 rounded-full border border-white/60 bg-white/25 pl-6 pr-2 shadow-[0_8px_32px_rgba(0,0,0,0.12)] backdrop-blur-2xl"
            style={{ WebkitBackdropFilter: "blur(24px)" }}
          >
            <SearchIcon className="h-[18px] w-[18px] shrink-0 text-neutral-500" />
            <input
              value={query}
              onChange={(e) => onQueryChange(e.target.value)}
              placeholder={searchPlaceholder}
              aria-label="검색"
              className="h-full flex-1 bg-transparent text-[16px] text-neutral-800 placeholder:text-neutral-500 outline-none"
            />
            <button
              type="submit"
              aria-label="보내기"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-neutral-900 transition hover:brightness-95 active:scale-95"
              style={{ backgroundColor: "#D4F94B" }}
            >
              <ArrowUpIcon className="h-[18px] w-[18px]" />
            </button>
          </form>
        </div>
      </div>
      )}
    </div>
  );
}

function SearchIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="11" cy="11" r="7" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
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

function CloseIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}
