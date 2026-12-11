"use client";

import { useRef, useState } from "react";

type Item = { label: string; hint: string; href?: string };

/**
 * Explore 퀵메뉴 — 탭 형태. 호버 시 보조색 알약 하이라이트가 항목 사이를 슝슝 이동.
 */
export default function ExploreMenu({
  items,
  onOpen,
  secondary = "#4241F9",
}: {
  items: Item[];
  onOpen: (label: string) => void;
  secondary?: string;
}) {
  const listRef = useRef<HTMLUListElement>(null);
  const [rect, setRect] = useState<{ left: number; top: number; width: number; height: number } | null>(null);

  function move(el: HTMLElement) {
    const parent = listRef.current;
    if (!parent) return;
    const p = parent.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    setRect({ left: r.left - p.left, top: r.top - p.top, width: r.width, height: r.height });
  }

  const itemCls =
    "relative inline-flex items-center rounded-full px-3 py-1 text-neutral-600 transition-colors duration-200 hover:text-white";

  return (
    <ul
      ref={listRef}
      onMouseLeave={() => setRect(null)}
      className="relative flex flex-wrap gap-x-1.5 gap-y-2 text-[15px]"
    >
      <span
        aria-hidden
        className="pointer-events-none absolute top-0 left-0 rounded-full transition-all duration-300 ease-out"
        style={{
          backgroundColor: secondary,
          transform: `translate(${rect?.left ?? 0}px, ${rect?.top ?? 0}px)`,
          width: rect?.width ?? 0,
          height: rect?.height ?? 0,
          opacity: rect ? 1 : 0,
        }}
      />
      {items.map((m) => (
        <li key={m.label} onMouseEnter={(e) => move(e.currentTarget)}>
          {m.href ? (
            <a href={m.href} target="_blank" rel="noopener noreferrer" title={m.hint} className={itemCls}>
              <span className="relative z-10">{m.label}</span>
            </a>
          ) : (
            <button type="button" title={m.hint} onClick={() => onOpen(m.label)} className={itemCls}>
              <span className="relative z-10">{m.label}</span>
            </button>
          )}
        </li>
      ))}
    </ul>
  );
}
