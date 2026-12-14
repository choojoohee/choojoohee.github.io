"use client";

import { useMemo, useRef, useState } from "react";
import { books as catalog } from "@/content/projects/books";
import type { Book } from "@/types/project";
import { filterBooks } from "@/features/projects/filterBooks";
import { easeOut, serif } from "@/styles/tokens";
import BookFlipViewer from "@/components/sections/BookFlipViewer";

/**
 * Books — Editorial & Publishing 책장.
 * 가운데 정면 책(front) 하나를 크게 두고, 양옆에 책등이 꽂힌 책장처럼 배치한다(일부는 기울어짐).
 * 화면보다 넓으면 드래그로 가로 스크롤, 호버하면 책 표지가 살짝 드러난다.
 * 책등을 누르면 부드럽게 솟아오르며 표지 + 정보로 펼쳐진다.
 * 표지·책등 이미지는 Book.cover / Book.spineImg (public/projects/homilbooks/shelf)
 * 내지가 있는 책(Book.pages)은 펼친 표지를 누르면 전체화면 뷰어에서 페이지를 넘겨본다.
 */

export default function BooksShelf({ query = "" }: { query?: string }) {
  const [selected, setSelected] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{ x: number; left: number } | null>(null);
  const movedRef = useRef(false);

  const books = useMemo(() => filterBooks(catalog, query), [query]);
  const shelf = useMemo(() => groupSeries(books), [books]);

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
          className="relative inline-block font-semibold leading-[0.98] text-neutral-900"
          style={{ fontFamily: serif, fontSize: "clamp(38px,7vw,88px)" }}
        >
          <span className="relative z-10 block">Editorial</span>
          <span className="relative z-10 block">Publishing</span>
          {/* & — 두 단어 사이 가운데에 크게 겹친다 */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-[54%] font-normal italic leading-none mix-blend-multiply"
            style={{ fontSize: "1.9em", color: "#D4F94B" }}
          >
            &amp;
          </span>
          <span className="sr-only"> &amp; </span>
        </h2>
      </header>

      {/* 책장 — 풀블리드 가로 스크롤 + 드래그 */}
      <div
        ref={scrollRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerLeave={onPointerUp}
        className="mt-6 flex flex-1 cursor-grab touch-pan-x select-none items-end overflow-x-auto overflow-y-hidden pt-24 pb-16 active:cursor-grabbing [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        style={{ perspective: "1200px" }}
      >
        <ul className="mx-auto flex w-max items-end gap-6 px-12">
          {shelf.map((group) => (
            <li
              key={group.key}
              className={`${group.books.length > 1 ? "flex items-end gap-0" : ""} ${group.books.some((b) => b.front) ? "mx-10" : ""}`}
            >
              {group.books.map((b) =>
                selected === b.id ? (
                  <OpenBook key={b.id} book={b} grouped={group.books.length > 1} />
                ) : (
                  <BookItem key={b.id} book={b} onOpen={() => openBook(b.id)} />
                ),
              )}
            </li>
          ))}
        </ul>
      </div>
      {books.length === 0 && <p className="px-8 text-[15px] text-neutral-400">검색 결과가 없어요.</p>}
    </section>
  );
}

/** 책등/정면 — 호버 시 떠오르고 표지가 살짝 드러남 */
function BookItem({ book, onOpen }: { book: Book; onOpen: () => void }) {
  return (
    <div style={{ transform: `rotate(${book.tilt ?? 0}deg)`, transformOrigin: "bottom center", perspective: "900px" }}>
      <button
        type="button"
        onClick={onOpen}
        title={book.title}
        className="book-hover3d relative block overflow-hidden rounded-[3px] shadow-[2px_4px_16px_rgba(0,0,0,0.18)]"
        style={{ width: book.w, height: book.h, backgroundColor: book.spine, color: book.ink }}
      >
        {book.front && book.cover ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={book.cover} alt={`${book.title} 표지`} draggable={false} className="h-full w-full rounded-[3px] object-cover" />
        ) : !book.front && book.spineImg ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={book.spineImg} alt={`${book.title} 책등`} draggable={false} className="h-full w-full rounded-[3px] object-cover" />
        ) : book.front ? (
          <span className="flex h-full w-full flex-col items-center justify-center px-3 text-center">
            <span className="text-[13px] font-semibold leading-snug">{book.title}</span>
            <span className="mt-1.5 text-[10px] opacity-60">표지 이미지 자리</span>
          </span>
        ) : (
          <span className="flex h-full w-full items-center justify-center">
            <span className="max-h-[85%] overflow-hidden whitespace-nowrap text-[13px] font-semibold tracking-tight" style={{ writingMode: "vertical-rl" }}>
              {book.title}
            </span>
          </span>
        )}
        {/* 책배(페이지) — 3D로 기울 때 드러남 */}
        <span className="pointer-events-none absolute inset-y-0 left-0 w-[3px] bg-white/30" />
      </button>
    </div>
  );
}

/** 펼쳐진 책 */
function OpenBook({ book, grouped = false }: { book: Book; grouped?: boolean }) {
  const [reading, setReading] = useState(false);
  const readable = Boolean(book.cover && book.pages?.length);
  return (
    <div className={`${grouped ? "" : "mx-4"} flex items-end gap-8`} style={{ animation: `bookRise .5s ${easeOut} both` }}>
        {book.cover ? (
          <button
            type="button"
            disabled={!readable}
            onClick={() => setReading(true)}
            aria-label={readable ? `${book.title} 내지 보기` : undefined}
            className="group relative h-[440px] shrink-0 overflow-hidden rounded-[4px] shadow-[0_24px_50px_rgba(0,0,0,0.28)] transition-transform duration-500 enabled:cursor-zoom-in enabled:hover:-translate-y-1.5"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={book.cover} alt={`${book.title} 표지`} draggable={false} className="block h-full w-auto" />
            {/* 책등 쪽 접힘 그림자 */}
            <span className="pointer-events-none absolute inset-y-0 left-0 w-3 bg-gradient-to-r from-black/20 to-transparent" />
            {readable && (
              <span className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-center bg-gradient-to-t from-black/60 to-transparent pt-10 pb-4 text-[12px] font-medium tracking-wide text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                내지 보기 →
              </span>
            )}
          </button>
        ) : (
          <div
            className="relative flex h-[440px] w-[300px] shrink-0 flex-col items-center justify-center overflow-hidden rounded-[4px] text-center shadow-[0_24px_50px_rgba(0,0,0,0.28)]"
            style={{ backgroundColor: book.spine, color: book.ink }}
          >
            <span className="px-4 text-[18px] font-semibold leading-snug">{book.title}</span>
            <span className="mt-2 text-[11px] opacity-70">표지 이미지 자리</span>
            <span className="pointer-events-none absolute inset-y-0 left-0 w-3 bg-black/15" />
          </div>
        )}
        <div className="flex h-[440px] w-[min(60vw,300px)] min-w-0 flex-col pt-4">
          <h3 className="text-[26px] font-semibold text-neutral-900" style={{ fontFamily: serif }}>
            {book.title}
          </h3>
          <p className="mt-1 text-[14px] text-neutral-500">{book.author}</p>
          <dl className="mt-5 space-y-1.5 text-[13px]">
            <Row k="Publisher" v={book.publisher} href={book.publisherUrl} />
            <Row k="Year" v={book.year} />
          </dl>
          <p className="mt-5 text-[14px] leading-relaxed text-neutral-600">{book.desc}</p>
          {book.detailUrl && (
            <a
              href={book.detailUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-auto self-start text-[13px] text-neutral-400 underline-offset-4 transition-colors hover:text-neutral-700 hover:underline"
            >
              자세히 보기
            </a>
          )}
        </div>
        {reading && book.cover && book.pages && (
          <BookFlipViewer
            title={book.title}
            cover={book.cover}
            pages={book.pages}
            aspect={book.pageAspect ?? 0.7}
            onClose={() => setReading(false)}
          />
        )}
      </div>
  );
}

function groupSeries(items: Book[]): { key: string; books: Book[] }[] {
  const groups: { key: string; books: Book[] }[] = [];
  for (const book of items) {
    const prev = groups[groups.length - 1];
    if (book.series && prev?.books[0]?.series === book.series) {
      prev.books.push(book);
    } else {
      groups.push({ key: book.series ? `${book.series}-${book.id}` : book.id, books: [book] });
    }
  }
  return groups;
}

function Row({ k, v, href }: { k: string; v: string; href?: string }) {
  return (
    <div className="flex gap-4">
      <dt className="w-20 shrink-0 text-neutral-400">{k}</dt>
      <dd className="text-neutral-700">
        {href ? (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="underline-offset-4 transition-colors hover:underline"
            onPointerDown={(e) => e.stopPropagation()}
          >
            {v}
          </a>
        ) : (
          v
        )}
      </dd>
    </div>
  );
}
