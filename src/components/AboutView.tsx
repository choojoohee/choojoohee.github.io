"use client";

/**
 * Work — 두 줄 세리프 타이틀 + 카드가 우측에서 좌측으로 물결처럼 흘러오고,
 * 좌측 끝에서 블러로 흐려지며 사라지는 연출. (GNB Work)
 * 카드 텍스트는 Explore 메뉴 항목과 동일.
 */

const SERIF = "'Playfair Display', serif";
const BG = "#F3F3F3";

type Card = { label: string; hint: string; tint: string };

const CARDS: Card[] = [
  { label: "Books", hint: "도서·동화책 작업", tint: "#E7D8C9" },
  { label: "Branding", hint: "로고·브랜드 0→1", tint: "#D7E3D2" },
  { label: "Data", hint: "데이터 기반 디벨롭", tint: "#CFE0E6" },
  { label: "Ideation", hint: "아이디어 도출", tint: "#E6D6E2" },
  { label: "Reviews", hint: "주변 평가·소개", tint: "#EADFC9" },
  { label: "Sound", hint: "음성·음악", tint: "#DCDAEA" },
  { label: "Character", hint: "캐릭터 작업", tint: "#E9DCD2" },
  { label: "Motion", hint: "숏츠·영상", tint: "#D4E3DB" },
  { label: "Code", hint: "코드까지", tint: "#E5DAC5" },
  { label: "Promotion", hint: "프로모션·캠페인", tint: "#D8DFEA" },
  { label: "Figma", hint: "피그마 링크", tint: "#E3DCE8" },
];

export default function AboutView({ onOpen }: { onOpen?: (label: string) => void }) {
  const loop = [...CARDS, ...CARDS]; // 끊김 없는 마퀴용

  return (
    <div className="relative h-full w-full overflow-hidden">
      {/* 타이틀 */}
      <header className="absolute left-10 top-12 z-20 sm:left-16">
        <h2 className="font-semibold leading-[0.95] text-neutral-900" style={{ fontFamily: SERIF, fontSize: "clamp(40px,7vw,92px)" }}>
          Choojoohee
          <br />
          Work
        </h2>
        <p className="mt-4 text-[14px] text-neutral-500">A collection of my work.</p>
      </header>

      {/* 카드 물결 흐름 (우 → 좌) */}
      <div className="absolute inset-x-0 bottom-[14%] top-[46%] overflow-hidden">
        <div
          className="flex h-full w-max items-center gap-7 pl-[30vw] hover:[animation-play-state:paused]"
          style={{ animation: "aboutMarquee 32s linear infinite" }}
        >
          {loop.map((c, i) => (
            <div
              key={i}
              style={{
                marginTop: i % 2 === 0 ? 0 : 36,
                animation: "aboutFloat 4s ease-in-out infinite",
                animationDelay: `${(i % CARDS.length) * 0.3}s`,
              }}
            >
              <button
                type="button"
                onClick={() => onOpen?.(c.label)}
                className="flex h-[220px] w-[158px] shrink-0 flex-col overflow-hidden rounded-[10px] text-left shadow-[0_14px_36px_rgba(0,0,0,0.12)] transition-all duration-300 ease-out hover:-translate-y-2 hover:scale-[1.05] hover:shadow-[0_26px_60px_rgba(0,0,0,0.2)]"
                style={{ backgroundColor: c.tint }}
              >
                <div className="flex-1 bg-black/5" />
                <div className="px-3 py-2.5">
                  <p className="text-[13px] font-semibold text-neutral-800">{c.label}</p>
                  <p className="text-[10px] text-neutral-500">{c.hint}</p>
                </div>
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* 좌측 — 블러로 흐려지며 사라짐 */}
      <div
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-[34%]"
        style={{
          backdropFilter: "blur(9px)",
          WebkitBackdropFilter: "blur(9px)",
          maskImage: "linear-gradient(to right, black 0%, black 25%, transparent 100%)",
          WebkitMaskImage: "linear-gradient(to right, black 0%, black 25%, transparent 100%)",
        }}
      />
      <div
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-[22%]"
        style={{ background: `linear-gradient(to right, ${BG} 10%, transparent 100%)` }}
      />
    </div>
  );
}
