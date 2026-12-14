"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";

/**
 * 책 내지 전체화면 뷰어 — 3D 페이지 넘김.
 * 한 장(leaf)은 앞면/뒷면 두 쪽. 오른쪽 장을 책등 기준으로 -180° 돌려 넘긴다.
 * 회색 바닥 위에 책이 놓인 목업처럼 — 책 아래로 부드러운 그림자.
 * 넘기기: 오른쪽/왼쪽 클릭, ← → 키, 스와이프. 닫기: Esc, 바닥 클릭, ✕(FullscreenPanel과 동일한 글래스 버튼).
 */

type Props = {
  title: string;
  cover: string;
  /** 읽는 순서대로 [1L, 1R, 2L, 2R, ...] */
  pages: string[];
  /** 한 쪽의 가로/세로 비율 */
  aspect: number;
  /** 빈 뒷면 색 */
  paper?: string;
  onClose: () => void;
};

const FLIP_MS = 900;
const EASE = "cubic-bezier(.645,.045,.355,1)";

const FLOOR = "#D6D6D6";

export default function BookFlipViewer({ title, cover, pages, aspect, paper = "#f4f2ee", onClose }: Props) {
  const leaves = useMemo(() => {
    const faces: (string | null)[] = [cover, ...pages];
    if (faces.length % 2) faces.push(null);
    const out: { front: string | null; back: string | null }[] = [];
    for (let i = 0; i < faces.length; i += 2) out.push({ front: faces[i], back: faces[i + 1] });
    return out;
  }, [cover, pages]);

  const total = leaves.length;
  const [turned, setTurned] = useState(0); // 넘긴 장 수 (0 = 닫힌 표지, total = 다 읽음)
  const [visible, setVisible] = useState(false);
  const swipeRef = useRef<number | null>(null);
  const swipedRef = useRef(false);

  const next = useCallback(() => setTurned((t) => Math.min(total, t + 1)), [total]);
  const prev = useCallback(() => setTurned((t) => Math.max(0, t - 1)), []);

  const close = useCallback(() => {
    setVisible(false);
    window.setTimeout(onClose, 250);
  }, [onClose]);

  useEffect(() => {
    const raf = requestAnimationFrame(() => setVisible(true));
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        e.stopPropagation(); // 뒤의 FullscreenPanel까지 닫히지 않게
        close();
      } else if (e.key === "ArrowRight") next();
      else if (e.key === "ArrowLeft") prev();
    }
    window.addEventListener("keydown", onKey, true);
    return () => {
      cancelAnimationFrame(raf);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey, true);
    };
  }, [close, next, prev]);

  // 이미지 미리 불러오기 — 넘길 때 깜빡임 방지
  useEffect(() => {
    [cover, ...pages].forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, [cover, pages]);

  function onBookClick(e: React.MouseEvent<HTMLDivElement>) {
    if (swipedRef.current) {
      swipedRef.current = false; // 스와이프 직후의 click은 무시
      return;
    }
    const r = e.currentTarget.getBoundingClientRect();
    if (e.clientX > r.left + r.width / 2) next();
    else prev();
  }

  // 닫힌 표지는 가운데로, 다 넘기면 뒷표지를 가운데로
  const shift = turned === 0 ? "-25%" : turned === total ? "25%" : "0%";

  if (typeof document === "undefined") return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${title} 내지 보기`}
      className="fixed inset-0 z-[100] flex select-none flex-col items-center justify-center"
      style={{
        opacity: visible ? 1 : 0,
        transition: "opacity .25s ease",
        // 회색 바닥 — 가운데가 살짝 밝은 조명
        background: `radial-gradient(ellipse at 50% 45%, #E4E4E4 0%, ${FLOOR} 70%)`,
      }}
      // 포털이어도 React 이벤트는 책장(드래그 스크롤)까지 버블링되므로 차단
      onPointerDown={(e) => {
        e.stopPropagation();
        swipeRef.current = e.clientX;
      }}
      onPointerMove={(e) => e.stopPropagation()}
      onPointerUp={(e) => {
        e.stopPropagation();
        if (swipeRef.current === null) return;
        const dx = e.clientX - swipeRef.current;
        swipeRef.current = null;
        swipedRef.current = Math.abs(dx) > 50;
        if (dx < -50) next();
        else if (dx > 50) prev();
      }}
      onClick={(e) => {
        if (swipedRef.current) {
          swipedRef.current = false;
          return;
        }
        if (e.target === e.currentTarget) close();
      }}
    >
      {/* 닫기 — FullscreenPanel과 같은 위치·스타일 */}
      <button
        type="button"
        onClick={close}
        aria-label={`${title} 내지 닫기`}
        className="absolute right-6 top-6 z-20 flex h-12 w-12 items-center justify-center rounded-full border border-white/60 bg-white/30 text-neutral-700 shadow-[0_8px_32px_rgba(0,0,0,0.12)] backdrop-blur-2xl transition hover:bg-white/50 active:scale-95"
        style={{ WebkitBackdropFilter: "blur(24px)" }}
      >
        <CloseIcon className="h-5 w-5" />
      </button>

      {/* 책 */}
      <div
        className="relative"
        style={{
          width: `min(92vw, calc(76vh * ${2 * aspect}))`,
          aspectRatio: `${2 * aspect} / 1`,
          perspective: "2600px",
          transform: `translateX(${shift}) scale(${visible ? 1 : 0.94})`,
          transition: `transform ${FLIP_MS}ms ${EASE}`,
        }}
      >
        <div className="absolute inset-0 cursor-pointer" style={{ transformStyle: "preserve-3d" }} onClick={onBookClick}>
          {leaves.map((leaf, i) => {
            const isTurned = i < turned;
            return (
              <div
                key={i}
                className="absolute top-0 left-1/2 h-full w-1/2"
                style={{
                  transformOrigin: "left center",
                  transformStyle: "preserve-3d",
                  transform: `rotateY(${isTurned ? -180 : 0}deg)`,
                  zIndex: isTurned ? i + 1 : total - i,
                  // z-index는 넘김 중간에 바꿔야 겹침이 자연스럽다
                  transition: `transform ${FLIP_MS}ms ${EASE}, z-index 0s ${FLIP_MS / 2}ms`,
                }}
              >
                <Face src={leaf.front} paper={paper} side="front" shade={isTurned} />
                <Face src={leaf.back} paper={paper} side="back" shade={!isTurned} />
              </div>
            );
          })}
        </div>
        {/* 바닥 그림자 — 페이지마다 아래로 번지는 그림자 + 가운데 접힘 부분이 가장 진함 */}
        <FloorShadow side="left" show={turned > 0} />
        <FloorShadow side="right" show={turned < total} />
        <div
          className="pointer-events-none absolute -bottom-[3%] left-1/2 h-[8%] w-[10%] -translate-x-1/2 rounded-[50%] bg-black/35 blur-lg"
          style={{ opacity: turned > 0 && turned < total ? 1 : 0, transition: `opacity ${FLIP_MS}ms ${EASE}`, zIndex: -1 }}
        />
      </div>
    </div>,
    document.body,
  );
}

function Face({
  src,
  paper,
  side,
  shade,
}: {
  src: string | null;
  paper: string;
  side: "front" | "back";
  shade: boolean;
}) {
  const isBack = side === "back";
  return (
    <div
      className={`absolute inset-0 overflow-hidden ${isBack ? "rounded-l-[3px]" : "rounded-r-[3px]"}`}
      style={{
        backfaceVisibility: "hidden",
        WebkitBackfaceVisibility: "hidden",
        transform: isBack ? "rotateY(180deg)" : undefined,
        backgroundColor: paper,
        boxShadow: "0 1px 2px rgba(0,0,0,.12)",
      }}
    >
      {src && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt="" draggable={false} className="h-full w-full object-cover" />
      )}
      {/* 책등 쪽 접힘 그림자 */}
      <span
        className="pointer-events-none absolute inset-y-0 w-[12%]"
        style={{
          [isBack ? "right" : "left"]: 0,
          background: `linear-gradient(${isBack ? "to left" : "to right"}, rgba(0,0,0,.18), transparent)`,
        }}
      />
      {/* 넘어가는 동안 면이 어두워졌다 밝아지는 빛 */}
      <span
        className="pointer-events-none absolute inset-0 bg-black"
        style={{ opacity: shade ? 0.35 : 0, transition: `opacity ${FLIP_MS}ms ${EASE}` }}
      />
    </div>
  );
}

function FloorShadow({ side, show }: { side: "left" | "right"; show: boolean }) {
  return (
    <div
      className="pointer-events-none absolute top-[6%] h-[100%] w-1/2"
      style={{
        [side]: 0,
        zIndex: -1,
        opacity: show ? 1 : 0,
        transition: `opacity ${FLIP_MS}ms ${EASE}`,
        // 바닥에 닿는 아래쪽이 진하고, 가운데(책등) 쪽으로 더 짙게
        background: `radial-gradient(ellipse 70% 30% at ${side === "left" ? "75%" : "25%"} 92%, rgba(0,0,0,.38), rgba(0,0,0,0) 70%)`,
        filter: "blur(14px)",
      }}
    />
  );
}

function CloseIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}
