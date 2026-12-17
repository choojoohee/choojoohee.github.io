"use client";

/**
 * 경력 카탈로그 — The Menil Collection 스타일 그리드.
 * 년도 · 경력 기간 · 직급 · 주요 직무 + 썸네일(placeholder). 최신(이투스) 순.
 */

type Job = {
  id: string;
  year: string;
  org: string;
  period: string;
  role: string;
  desc: string;
  grad: string; // 썸네일 placeholder 그라데이션
};

const JOBS: Job[] = [
  {
    id: "etoos",
    year: "2024 – 현재",
    org: "이투스 AI융합연구소",
    period: "2024.07 – 현재",
    role: "대리 입사 → 과장 (2025.01~)",
    desc: "최초 디자이너로 합류해 디자인 전반 주도. 정시 Pick(QupidAI) 로고·브랜딩부터 프론트엔드까지 0→1 구축, GA 데이터 기반 UX 개선.",
    grad: "linear-gradient(135deg,#875FFF,#4241F9)",
  },
  {
    id: "natural",
    year: "2023 – 2024",
    org: "내츄럴앤도텍 — 니들리 / 니드인",
    period: "2023.02 – 2024.02",
    role: "프로덕트 디자이너",
    desc: "헬스케어 서비스 니들리·니드인의 UI/UX 디자인. 사용자 플로우 설계와 화면 디자인 담당.",
    grad: "linear-gradient(135deg,#3FD6BF,#2E7D5B)",
  },
  {
    id: "champ",
    year: "2019 – 2023",
    org: "챔프스터디 (해커스)",
    period: "2019.08 – 2023.03",
    role: "UI/UX 디자이너",
    desc: "교육 서비스 웹·앱 UI/UX. 이벤트·프로모션 페이지와 배너·카드뉴스 등 마케팅 산출물 디자인.",
    grad: "linear-gradient(135deg,#E8762B,#C0392B)",
  },
  {
    id: "polled",
    year: "2019",
    org: "폴레드",
    period: "2019.07 – 2019.08",
    role: "디자이너",
    desc: "그래픽·브랜딩 디자인 작업.",
    grad: "linear-gradient(135deg,#D96BA0,#6A1B9A)",
  },
  {
    id: "homilbat",
    year: "2017 – 2019",
    org: "호밀밭",
    period: "2017.10 – 2019.02",
    role: "편집 디자이너",
    desc: "단행본·출판물 편집 디자인. 표지·내지 타이포그래피와 레이아웃 설계.",
    grad: "linear-gradient(135deg,#D8B44A,#8D6E63)",
  },
  {
    id: "firstseen",
    year: "2017",
    org: "처음본디자인",
    period: "2017.05 – 2017.07",
    role: "디자이너",
    desc: "그래픽 디자인 작업.",
    grad: "linear-gradient(135deg,#BFC7CE,#546E7A)",
  },
  {
    id: "dongguk",
    year: "2014 – 2016",
    org: "동국대학교 미술학과",
    period: "2014.03 – 2016.02",
    role: "학사 · 학점 4.3 / 4.5",
    desc: "미술 전공. 그림에서 출발해 편집·UX·코드로 넓혀온 토대.",
    grad: "linear-gradient(135deg,#1f1f1f,#424242)",
  },
];

export default function CareerCatalog({ onBack }: { onBack: () => void }) {
  return (
    <div className="h-full w-full overflow-y-auto" style={{ backgroundColor: "#F3F3F3" }}>
      <div className="w-full px-8 pb-40 pt-14 sm:px-14">
        {/* 상단 */}
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={onBack}
            className="text-[13px] text-neutral-500 transition-colors hover:text-neutral-900"
          >
            ← About
          </button>
          <p className="text-[11px] uppercase tracking-[0.2em] text-neutral-400">Career</p>
        </div>

        <h2 className="mt-6 text-[clamp(32px,5vw,56px)] font-extrabold tracking-[-0.02em] text-neutral-900">경력</h2>

        {/* 카탈로그 그리드 */}
        <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {JOBS.map((j) => (
            <article key={j.id} className="border-t border-neutral-900 pt-3">
              <p className="text-[13px] font-bold text-neutral-900">{j.year}</p>
              <div className="mt-3 space-y-1 text-[12px] leading-relaxed text-neutral-600">
                <p className="text-[14px] font-semibold text-neutral-900">{j.org}</p>
                <p className="text-neutral-400">{j.period}</p>
                <p className="font-medium text-neutral-700">{j.role}</p>
                <p className="mt-2">{j.desc}</p>
              </div>
              <div className="mt-4 aspect-[4/3] w-full overflow-hidden rounded-sm" style={{ background: j.grad }}>
                <div className="flex h-full w-full items-end p-3">
                  <span className="text-[11px] font-medium text-white/80">{j.org}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
