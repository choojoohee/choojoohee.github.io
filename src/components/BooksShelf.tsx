"use client";

import { useMemo, useRef, useState } from "react";

/**
 * Books — 에디토리얼 책장 (풀블리드 가로 스크롤).
 * 드래그로 책을 넘기고(가로 스크롤), 호버하면 책 표지가 살짝 드러난다.
 * 책등을 누르면 부드럽게 솟아오르며 표지 + 정보로 펼쳐진다. (표지 이미지는 추후)
 */

const SERIF = "'Playfair Display', serif";
const EASE = "cubic-bezier(.22,1,.36,1)";

type Book = {
  id: string;
  title: string;
  author: string;
  year: string;
  publisher: string;
  desc: string;
  spine: string;
  ink: string;
  w: number;
  h: number;
  tilt?: number;
  front?: boolean;
};

const BOOKS: Book[] = [
  { id: "b1", title: "동화 프로젝트 벽돌", author: "추주희", year: "2021", publisher: "출판사", desc: "표지·내지 편집과 삽화 방향을 잡은 그림책 작업. (설명 자리)", spine: "#1f1f1f", ink: "#f2f2f2", w: 30, h: 300, tilt: -5 },
  { id: "b2", title: "편집 디자인", author: "추주희", year: "2020", publisher: "출판사", desc: "텍스트 중심 단행본의 타이포그래피와 그리드 설계. (설명 자리)", spine: "#E86FA0", ink: "#fff", w: 26, h: 268 },
  { id: "b3", title: "그림책 ㄱ", author: "추주희", year: "2022", publisher: "출판사", desc: "유아 대상 그림책. 캐릭터와 장면 구성. (설명 자리)", spine: "#E8E2D4", ink: "#2a2a2a", w: 24, h: 250, tilt: 4 },
  { id: "b4", title: "아트북", author: "추주희", year: "2023", publisher: "출판사", desc: "이미지 비중이 큰 아트북. 표지에 작품 사진을 전면 배치. (설명 자리)", spine: "#14213D", ink: "#fff", w: 150, h: 300, front: true },
  { id: "b5", title: "시리즈 표지", author: "추주희", year: "2021", publisher: "출판사", desc: "시리즈 일관성을 위한 표지 시스템. (설명 자리)", spine: "#C0392B", ink: "#fff", w: 22, h: 286 },
  { id: "b6", title: "S, M, L, XL", author: "추주희", year: "2022", publisher: "출판사", desc: "판형 실험 단행본. 두껍고 묵직한 본문 조판. (설명 자리)", spine: "#283593", ink: "#fff", w: 150, h: 316, front: true },
  { id: "b7", title: "리플렛", author: "추주희", year: "2020", publisher: "출판사", desc: "접지 구조를 고려한 인쇄물. (설명 자리)", spine: "#D8B44A", ink: "#2a2a2a", w: 20, h: 240, tilt: -3 },
  { id: "b8", title: "컬러 에디션", author: "추주희", year: "2023", publisher: "출판사", desc: "컬러 팔레트 실험. (설명 자리)", spine: "#2E7D5B", ink: "#fff", w: 28, h: 272 },
  { id: "b9", title: "그림책 ㄴ", author: "추주희", year: "2022", publisher: "출판사", desc: "손그림 질감을 살린 작업. (설명 자리)", spine: "#1f1f1f", ink: "#f2f2f2", w: 26, h: 258, tilt: 5 },
  { id: "b10", title: "매거진", author: "추주희", year: "2021", publisher: "출판사", desc: "정기 간행물 편집. (설명 자리)", spine: "#E8762B", ink: "#fff", w: 32, h: 296 },
  { id: "b11", title: "노트", author: "추주희", year: "2020", publisher: "출판사", desc: "굿즈성 노트 디자인. (설명 자리)", spine: "#8D6E63", ink: "#fff", w: 24, h: 252 },
  { id: "b12", title: "컬렉션", author: "추주희", year: "2023", publisher: "출판사", desc: "작업 모음집. (설명 자리)", spine: "#EFE9E0", ink: "#2a2a2a", w: 22, h: 266, tilt: -4 },
  { id: "b13", title: "아카이브", author: "추주희", year: "2022", publisher: "출판사", desc: "아카이브 북. (설명 자리)", spine: "#4E342E", ink: "#fff", w: 30, h: 282 },
  { id: "b14", title: "작은 그림책", author: "추주희", year: "2021", publisher: "출판사", desc: "포켓 그림책. (설명 자리)", spine: "#F4C542", ink: "#2a2a2a", w: 22, h: 246, tilt: 3 },
  { id: "b15", title: "포스터북", author: "추주희", year: "2023", publisher: "출판사", desc: "포스터형 대형 판형. (설명 자리)", spine: "#1565C0", ink: "#fff", w: 150, h: 308, front: true },
  { id: "b16", title: "스토리북", author: "추주희", year: "2020", publisher: "출판사", desc: "서사 중심 그림책. (설명 자리)", spine: "#6A1B9A", ink: "#fff", w: 28, h: 290 },
  { id: "b17", title: "두꺼운 책", author: "추주희", year: "2019", publisher: "출판사", desc: "두꺼운 본문 조판. (설명 자리)", spine: "#24303A", ink: "#fff", w: 40, h: 304 },
  { id: "b18", title: "미니 에디션", author: "추주희", year: "2022", publisher: "출판사", desc: "미니 사이즈 에디션. (설명 자리)", spine: "#00897B", ink: "#fff", w: 20, h: 238, tilt: -2 },
];

export default function BooksShelf({ query = "" }: { query?: string }) {
  const [selected, setSelected] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{ x: number; left: number } | null>(null);
  const movedRef = useRef(false);

  const books = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return BOOKS;
    return BOOKS.filter((b) => b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q));
  }, [query]);

  function onPointerDown(e: React.PointerEvent) {
    if (!scrollRef.current) return;
    dragRef.current = { x: e.clientX, left: scrollRef.current.scrollLeft };
    movedRef.current = false;
  }
  function onPointerMove(e: React.PointerEvent) {
    if (!dragRef.current || !scrollRef.current) return;
    const dx = e.clientX - dragRef.current.x;
    if (Math.abs(dx) > 4) movedRef.current = true;
    scrollRef.current.scrollLeft = dragRef.current.left - dx;
  }
  function onPointerUp() {
    dragRef.current = null;
  }

  function openBook(id: string) {
    if (movedRef.current) return; // 드래그였으면 열지 않음
    setSelected(id);
  }

  return (
    <section className="flex min-h-full flex-col pt-16">
      {/* 타이틀 — 두 줄만 */}
      <header className="px-8 text-center sm:px-12">
        <h2
          className="font-semibold leading-[0.98] text-neutral-900"
          style={{ fontFamily: SERIF, fontSize: "clamp(38px,7vw,88px)" }}
        >
          Selected
          <br />
          Bookworks
        </h2>
      </header>

      {/* 책장 — 풀블리드 가로 스크롤 + 드래그 */}
      <div
        ref={scrollRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerLeave={onPointerUp}
        className="mt-10 flex-1 cursor-grab touch-pan-x select-none overflow-x-auto overflow-y-hidden pt-20 pb-10 active:cursor-grabbing [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        style={{ perspective: "1200px" }}
      >
        <ul className="flex items-end justify-around px-10" style={{ width: "200vw" }}>
          {books.map((b) =>
            selected === b.id ? (
              <OpenBook key={b.id} book={b} onClose={() => setSelected(null)} />
            ) : (
              <BookItem key={b.id} book={b} onOpen={() => openBook(b.id)} />
            ),
          )}
        </ul>
      </div>
      {books.length === 0 && <p className="px-8 text-[15px] text-neutral-400">검색 결과가 없어요.</p>}
    </section>
  );
}

/** 책등/정면 — 호버 시 떠오르고 표지가 살짝 드러남 */
function BookItem({ book, onOpen }: { book: Book; onOpen: () => void }) {
  return (
    <li style={{ transform: `rotate(${book.tilt ?? 0}deg)`, transformOrigin: "bottom center", perspective: "900px" }}>
      <button
        type="button"
        onClick={onOpen}
        title={book.title}
        className="book-hover3d relative block rounded-[3px] shadow-[2px_3px_12px_rgba(0,0,0,0.16)]"
        style={{ width: book.w, height: book.h, backgroundColor: book.spine, color: book.ink }}
      >
        {book.front ? (
          <span className="flex h-full w-full flex-col items-center justify-center px-3 text-center">
            <span className="text-[13px] font-semibold leading-snug">{book.title}</span>
            <span className="mt-1.5 text-[10px] opacity-60">표지 이미지 자리</span>
          </span>
        ) : (
          <span className="flex h-full w-full items-center justify-center">
            <span className="max-h-[85%] overflow-hidden whitespace-nowrap text-[11px] font-semibold tracking-tight" style={{ writingMode: "vertical-rl" }}>
              {book.title}
            </span>
          </span>
        )}
        {/* 책배(페이지) — 3D로 기울 때 드러남 */}
        <span className="pointer-events-none absolute inset-y-0 left-0 w-[3px] bg-white/30" />
      </button>
    </li>
  );
}

/** 펼쳐진 책 */
function OpenBook({ book, onClose }: { book: Book; onClose: () => void }) {
  return (
    <li>
      <div className="mx-4 flex items-end gap-8" style={{ animation: `bookRise .5s ${EASE} both` }}>
        <div
          className="relative flex h-[372px] w-[252px] shrink-0 flex-col items-center justify-center overflow-hidden rounded-[4px] text-center shadow-[0_24px_50px_rgba(0,0,0,0.28)]"
          style={{ backgroundColor: book.spine, color: book.ink }}
        >
          <span className="px-4 text-[18px] font-semibold leading-snug">{book.title}</span>
          <span className="mt-2 text-[11px] opacity-70">표지 이미지 자리</span>
          <span className="pointer-events-none absolute inset-y-0 left-0 w-3 bg-black/15" />
        </div>
        <div className="flex h-[372px] w-[min(60vw,300px)] min-w-0 flex-col pt-4">
          <h3 className="text-[26px] font-semibold text-neutral-900" style={{ fontFamily: SERIF }}>
            {book.title}
          </h3>
          <p className="mt-1 text-[14px] text-neutral-500">{book.author}</p>
          <dl className="mt-5 space-y-1.5 text-[13px]">
            <Row k="Publisher" v={book.publisher} />
            <Row k="Year" v={book.year} />
          </dl>
          <p className="mt-5 text-[14px] leading-relaxed text-neutral-600">{book.desc}</p>
          <button type="button" onClick={onClose} className="mt-auto self-start text-[13px] text-neutral-400 underline-offset-4 transition-colors hover:text-neutral-700 hover:underline">
            접기
          </button>
        </div>
      </div>
    </li>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex gap-4">
      <dt className="w-20 shrink-0 text-neutral-400">{k}</dt>
      <dd className="text-neutral-700">{v}</dd>
    </div>
  );
}
