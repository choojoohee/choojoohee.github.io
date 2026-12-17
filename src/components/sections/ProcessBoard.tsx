"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Branding — 로고 0→1 아이디어 보드 (Figma식 팬/줌 캔버스).
 * 드래그로 이동, 휠로 확대/축소. 화살표가 그려지고 포스트잇이 붙는 연출.
 * 우하단 줌 인디케이터( − 100% + ). 하단 검색창은 FullscreenPanel 공용.
 */

const LIME = "#D4F94B";
const BLUE = "#4241F9";
const PURPLE = "#875FFF";
const MIN = 0.4;
const MAX = 2.4;

export default function ProcessBoard() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.8);
  const [t, setT] = useState({ x: 60, y: 40 });
  const drag = useRef<{ x: number; y: number; tx: number; ty: number } | null>(null);

  const clamp = (v: number) => Math.min(MAX, Math.max(MIN, v));

  // 휠 줌 (커서 기준) — passive:false 필요
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const rect = el.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;
      setScale((s) => {
        const ns = clamp(s * Math.exp(-e.deltaY * 0.0015));
        const k = ns / s;
        setT((p) => ({ x: mx - (mx - p.x) * k, y: my - (my - p.y) * k }));
        return ns;
      });
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);

  function zoomBy(f: number) {
    const el = wrapRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const mx = rect.width / 2;
    const my = rect.height / 2;
    setScale((s) => {
      const ns = clamp(s * f);
      const k = ns / s;
      setT((p) => ({ x: mx - (mx - p.x) * k, y: my - (my - p.y) * k }));
      return ns;
    });
  }

  function onPointerDown(e: React.PointerEvent) {
    drag.current = { x: e.clientX, y: e.clientY, tx: t.x, ty: t.y };
    e.currentTarget.setPointerCapture(e.pointerId);
  }
  function onPointerMove(e: React.PointerEvent) {
    if (!drag.current) return;
    setT({ x: drag.current.tx + (e.clientX - drag.current.x), y: drag.current.ty + (e.clientY - drag.current.y) });
  }
  function onPointerUp() {
    drag.current = null;
  }

  return (
    <div
      ref={wrapRef}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerLeave={onPointerUp}
      className="relative h-full w-full cursor-grab touch-none select-none active:cursor-grabbing"
      style={{ backgroundColor: "#ECEDEF" }}
    >
      {/* 변환 레이어 */}
      <div
        className="absolute left-0 top-0 origin-top-left"
        style={{ transform: `translate(${t.x}px, ${t.y}px) scale(${scale})` }}
      >
        {/* 화살표 (그려지는 연출) */}
        <svg
          width={1880}
          height={1040}
          viewBox="0 0 1880 1040"
          className="pointer-events-none absolute left-0 top-0 overflow-visible"
        >
          <defs>
            <marker id="ah" markerWidth="9" markerHeight="9" refX="6" refY="4.5" orient="auto">
              <path d="M0.5,0.5 L8,4.5 L0.5,8.5" fill="none" stroke="#111" strokeWidth="1.4" />
            </marker>
          </defs>
          {ARROWS.map((d, i) => (
            <path
              key={i}
              d={d}
              fill="none"
              stroke="#111"
              strokeWidth={2}
              strokeLinecap="round"
              markerEnd="url(#ah)"
              pathLength={1}
              style={{
                strokeDasharray: 1,
                strokeDashoffset: 1,
                animation: `drawArrow .9s ease forwards`,
                animationDelay: `${0.5 + i * 0.5}s`,
              }}
            />
          ))}
        </svg>

        {/* 1. 포스트잇 (좌측, 붙는 연출) — 키워드 브레인스토밍 */}
        <Sticky x={40} y={70} rotate={-4} delay={0.15}>Cupid · 화살</Sticky>
        <Sticky x={52} y={240} rotate={3} delay={0.3}>연결 @</Sticky>
        <Sticky x={36} y={410} rotate={-2} delay={0.45}>무한 가능성 ∞</Sticky>

        {/* 2. 리서치 카드 (레퍼런스 2종 내장) */}
        <Card x={260} y={30} w={300}>
          <p className="text-center text-[15px] font-bold text-neutral-900">Research</p>
          <p className="mb-4 text-center text-[11px] text-neutral-400">브랜드 리서치 · 레퍼런스</p>

          <div className="aspect-[583/360] w-full overflow-hidden rounded-md bg-neutral-900">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/projects/QupidAI/logo-refe-1.png" alt="큐피드 화살 레퍼런스" draggable={false} className="h-full w-full object-cover" />
          </div>
          <p className="mt-3 text-[10px] font-medium uppercase tracking-[0.12em] text-neutral-400">Reference</p>
          <p className="mt-0.5 text-[13px] font-semibold text-neutral-800">큐피드 화살</p>
          <p className="mt-1 text-[12px] leading-relaxed text-neutral-500">AI가 한계의 장벽을 뚫고 인간 ∙ 지식 ∙ 기술을 연결지어줌을 형상화</p>

          <div className="mt-5 aspect-[583/360] w-full overflow-hidden rounded-md bg-neutral-900">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/projects/QupidAI/logo-refe-2.png" alt="행성 고리 레퍼런스" draggable={false} className="h-full w-full object-cover" />
          </div>
          <p className="mt-3 text-[10px] font-medium uppercase tracking-[0.12em] text-neutral-400">Reference</p>
          <p className="mt-0.5 text-[13px] font-semibold text-neutral-800">행성 고리</p>
          <p className="mt-1 text-[12px] leading-relaxed text-neutral-500">무한한 가능성을 상징. 연결된 지식 네트워크를 확장하며 새로운 가능성을 창출</p>
        </Card>

        {/* 3. 스케치 01 */}
        <Card x={640} y={160} w={380} flush>
          <div className="aspect-[16/10] w-full overflow-hidden bg-neutral-100">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/projects/QupidAI/logo-sketch.png" alt="Qupid AI 로고 스케치" draggable={false} className="h-full w-full object-cover" />
          </div>
          <div className="px-4 py-3">
            <p className="text-[12px] font-semibold text-neutral-700">스케치 01</p>
            <p className="mt-0.5 text-[11px] text-neutral-400">화살 + 고리 결합 형태 탐색</p>
          </div>
        </Card>

        {/* 4. Layout concept (스케치01 아래) */}
        <div
          data-pop
          className="absolute rounded-lg bg-white px-4 py-3 text-[12px] leading-relaxed text-neutral-600 shadow-[0_8px_24px_rgba(0,0,0,0.08)]"
          style={{ left: 620, top: 600, width: 300 }}
        >
          <span className="font-semibold text-neutral-800">Layout concept</span>
          <br />
          큐피드의 화살과 행성 고리를 결합하여 AI의 정밀함과 연결성을 상징
        </div>

        {/* 5. 스케치 02 */}
        <Card x={1060} y={130} w={300} flush>
          <div className="aspect-[2/3] w-full overflow-hidden bg-neutral-100">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/projects/QupidAI/logo-grid.png" alt="Qupid AI 로고 그리드" draggable={false} className="h-full w-full object-contain" />
          </div>
          <div className="px-4 py-3">
            <p className="text-[12px] font-semibold text-neutral-700">스케치 02</p>
            <p className="mt-0.5 text-[11px] text-neutral-400">그리드로 형태·곡률 정리</p>
          </div>
        </Card>

        {/* 6. 컬러 스와치 */}
        <div
          data-pop
          className="absolute rounded-xl bg-white p-3 shadow-[0_10px_30px_rgba(0,0,0,0.1)]"
          style={{ left: 1340, top: 80, width: 150 }}
        >
          <div className="flex h-[96px] items-start justify-start rounded-md p-2 text-[12px] font-semibold text-white" style={{ backgroundColor: PURPLE }}>
            135, 95, 255
          </div>
          <p className="mt-2 text-center text-[12px] text-neutral-500">Purple · #875FFF</p>
        </div>

        {/* 7-1. 최종 로고 — CI (워드마크) */}
        <Card x={1540} y={70} w={330}>
          <p className="mb-3 text-[12px] font-semibold text-neutral-700">최종 로고</p>
          <div className="flex h-[120px] w-full items-center justify-center rounded-md bg-white px-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/projects/QupidAI/logo-ci-black.svg" alt="QupidAI 로고" draggable={false} className="max-h-[56px] w-auto" />
          </div>
          <p className="mt-3 text-[12px] leading-relaxed text-neutral-500">
            큐피드의 화살과 행성 고리를 결합해 완성한 QupidAI 심볼과 워드마크.
          </p>
        </Card>

        {/* 7-2. 최종 로고 — 3D */}
        <Card x={1540} y={360} w={330}>
          <p className="mb-3 text-[12px] font-semibold text-neutral-700">최종 로고</p>
          <div className="aspect-[4/3] w-full overflow-hidden rounded-md bg-gradient-to-br from-[#F0EEFF] to-[#E3DEFF]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/projects/QupidAI/logo-3d.png" alt="QupidAI 3D 로고" draggable={false} className="h-full w-full object-contain" />
          </div>
          <p className="mt-3 text-[12px] leading-relaxed text-neutral-500">
            심볼에 질감과 입체감을 더해 구현한 3D 로고.
          </p>
        </Card>
      </div>

      {/* 우하단 줌 인디케이터 */}
      <div className="absolute bottom-6 right-6 flex items-center gap-1 rounded-full border border-neutral-200 bg-white/90 px-1.5 py-1 shadow-[0_6px_20px_rgba(0,0,0,0.1)] backdrop-blur">
        <ZoomBtn onClick={() => zoomBy(1 / 1.2)} label="축소">−</ZoomBtn>
        <button
          type="button"
          onClick={() => {
            setScale(0.8);
            setT({ x: 60, y: 40 });
          }}
          className="min-w-[52px] rounded-full px-2 py-1 text-center text-[13px] font-medium text-neutral-700 tabular-nums hover:bg-neutral-100"
          title="원래대로"
        >
          {Math.round(scale * 100)}%
        </button>
        <ZoomBtn onClick={() => zoomBy(1.2)} label="확대">+</ZoomBtn>
      </div>
    </div>
  );
}

// 화살표 경로들 (캔버스 좌표)
const ARROWS = [
  "M 560,320 C 600,300 612,250 640,240", // 리서치 → 스케치01
  "M 1020,280 C 1036,258 1046,208 1060,198", // 스케치01 → 스케치02
  "M 1360,300 C 1450,280 1496,212 1538,188", // 스케치02 → 최종로고(CI)
  "M 1492,150 C 1512,152 1524,156 1536,160", // 컬러 → 최종로고(CI)
  "M 1700,300 C 1700,322 1700,344 1700,356", // CI → 3D
];

function Card({ x, y, w, flush = false, children }: { x: number; y: number; w: number; flush?: boolean; children: ReactNode }) {
  return (
    <div
      data-pop
      className={`absolute rounded-xl bg-white shadow-[0_10px_30px_rgba(0,0,0,0.1)] ${flush ? "overflow-hidden" : "p-4"}`}
      style={{ left: x, top: y, width: w }}
    >
      {children}
    </div>
  );
}

/** 레퍼런스 카드 — 이미지를 카드 폭에 꽉 채우고 아래에 의미를 적는다 */
function RefCard({ x, y, src, title, desc }: { x: number; y: number; src: string; title: string; desc: string }) {
  return (
    <Card x={x} y={y} w={260} flush>
      <div className="aspect-[583/432] w-full overflow-hidden bg-neutral-900">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={`${title} 레퍼런스`} draggable={false} className="h-full w-full object-cover" />
      </div>
      <div className="px-4 py-3">
        <p className="text-[10px] font-medium uppercase tracking-[0.12em] text-neutral-400">Reference</p>
        <p className="mt-0.5 text-[13px] font-semibold text-neutral-800">{title}</p>
        <p className="mt-1 text-[12px] leading-relaxed text-neutral-500">{desc}</p>
      </div>
    </Card>
  );
}

function Sticky({ x, y, rotate, delay, children }: { x: number; y: number; rotate: number; delay: number; children: ReactNode }) {
  return (
    <div className="absolute" style={{ left: x, top: y, transform: `rotate(${rotate}deg)` }}>
      <div
        className="flex h-[120px] w-[150px] items-center justify-center p-3 text-center text-[13px] font-medium text-neutral-800 shadow-[0_8px_20px_rgba(0,0,0,0.12)]"
        style={{ backgroundColor: "#FFF27A", animation: `stickPop .5s cubic-bezier(.22,1.2,.36,1) both`, animationDelay: `${delay}s` }}
      >
        {children}
      </div>
    </div>
  );
}

function ZoomBtn({ onClick, label, children }: { onClick: () => void; label: string; children: ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="flex h-8 w-8 items-center justify-center rounded-full text-[18px] leading-none text-neutral-700 hover:bg-neutral-100"
    >
      {children}
    </button>
  );
}
