'use client';

import { useEffect, useRef, useState, type ComponentProps } from 'react';
import { Gnb } from './components/Gnb';
import { GuideHeader } from './GuideHeader';
import { GuideSection } from './GuideSectionComponent';

/** 프리뷰 컨테이너 폭에 따라 desktop/mobile Gnb를 자동 전환합니다 (실제 반응형 내비게이션처럼 동작). */
function ResponsiveGnb(props: ComponentProps<typeof Gnb>) {
  const ref = useRef<HTMLDivElement>(null);
  const [isNarrow, setIsNarrow] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => setIsNarrow(entry.contentRect.width < 700));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={ref} className="w-full">
      <Gnb {...props} compact mobile={isNarrow} />
    </div>
  );
}

// ─── Code snippets (Copy 용) ─────────────────────────────────────────────────

const CODE_IMPORT = `import { Gnb } from '@/app/design/components/Gnb';`;

const CODE_DEFAULT = `<Gnb />`;

const CODE_ACTIVE_NAV = `<Gnb activeNav="고등" />`;

const CODE_COMPACT = `<Gnb compact />`;

const CODE_USER_NAME = `<Gnb userName="김상은" loggedIn />`;

const CODE_LOGGED_OUT = `{/* 비로그인 — PC: 로그인 버튼 → LoginModal */}
<Gnb loggedIn={false} compact />

{/* 모바일 — 햄버거 하단 "로그인 하기" → LoginPage */}
<Gnb mobile loggedIn={false} />`;

const CODE_SUBITEM = `// 소메뉴 데이터 모델
interface ThumbCard { gradient: string; title: string; description: string; badge?: 'AD' | 'NEW'; }
interface SubItem {
  label: string;
  badge?: 'NEW' | 'EVENT';   // 라벨 우측 배지
  highlight?: boolean;        // 기본 강조(--primary)
  thumb?: ThumbCard;          // 호버 시 우측 썸네일/텍스트로 교체
}
interface SubGroup {
  header?: string;            // 헤더 타이틀(회색)
  pill?: string;              // 학년 배지 (예: '고1·2')
  items: SubItem[];
}`;

const CODE_FULL_USAGE = `import { Gnb } from '@/app/design/components/Gnb';

export default function MyPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[var(--bg)]">
      {/* GNB — sticky, full-width, backdrop-blur */}
      <Gnb userName="김상은" activeNav="고등" />

      <main className="flex-1 pt-[48px]">
        {/* page content */}
      </main>
    </div>
  );
}`;

// ─── Figma 스펙 테이블 데이터 ─────────────────────────────────────────────────

const SPEC_ROWS = [
  { property: 'Height', value: '48px', note: '고정값, flex-shrink 없음' },
  { property: 'Padding X', value: '120px (compact: 24px)', note: 'Figma 기준 1440px 레이아웃' },
  { property: 'Background', value: 'rgba(17,17,17,0.5)', note: '반투명 + backdrop-blur(50px)' },
  { property: 'Border-bottom', value: '1px var(--wh10)', note: 'rgba(255,255,255,0.1)' },
  { property: 'Position', value: 'sticky top-0', note: '스크롤 시 고정' },
  { property: 'Logo', value: 'Star SVG + "QupidAI" 텍스트', note: '15px, font-bold' },
  { property: 'Nav item', value: '14px, rgba(255,255,255,0.6)', note: '활성·hover 시 wh10 pill + white + chevron 180°' },
  { property: 'Login button', value: '14px semibold, bg: white, color: #111', note: 'rounded-full px-[14px] py-[5px] — 비로그인 PC' },
  { property: 'User chip', value: '14px, bg: var(--wh10)', note: 'px-[10px] py-[5px] rounded-full — 로그인 후' },
  { property: 'Mega menu bg', value: 'var(--bg900) = #1C1B23', note: 'py-[28px] · px 동일, border-b wh10' },
  { property: 'Mega menu 구조', value: '대메뉴 제목 | 소메뉴 그룹 | 썸네일', note: '좌→우, gap-[40px], 수직 구분선' },
  { property: 'Thumbnail (single)', value: 'w-176px h-116px rounded-[10px]', note: 'AD/NEW 배지, 제목 14px, 설명 12px' },
  { property: 'Thumbnail (multi)', value: 'w-156px h-104px × 3', note: '퍼플 라운지 전용, gap-[12px]' },
];

const API_ROWS = [
  { prop: 'userName', type: 'string', def: "'큐피드'", desc: '우측 유저 칩에 표시할 이름' },
  { prop: 'activeNav', type: "'중등' | '고등' | '서비스 결제' | '퍼플 라운지' | '고객지원'", def: 'undefined', desc: '활성화할 네비게이션 항목 (pill 강조 + hover 시 메가 메뉴)' },
  { prop: 'compact', type: 'boolean', def: 'false', desc: 'true → px-[24px] (미리보기·좁은 영역 용), false → px-[120px]' },
  { prop: 'mobile', type: 'boolean', def: 'false', desc: 'true → 풀스크린 오버레이 메뉴 (375px 기준), 메가 메뉴 비활성화' },
  { prop: 'loggedIn', type: 'boolean', def: 'true', desc: 'false → PC 우측 LoginButton(모달), mobile 하단 로그인 CTA(전체 화면). true → 프로필 칩' },
  { prop: 'onLoggedInChange', type: '(loggedIn: boolean) => void', def: 'undefined', desc: '로그인·로그아웃 시 상태 변경 콜백' },
  { prop: 'className', type: 'string', def: 'undefined', desc: '추가 Tailwind 클래스 병합' },
];

// ─── Guide Page ───────────────────────────────────────────────────────────────

export default function GnbGuide() {
  return (
    <div>
      <GuideHeader
        title="GNB"
        description="모든 페이지 상단에 고정되는 글로벌 내비게이션 바입니다. 반투명 배경(backdrop-blur)과 sticky 포지셔닝을 사용하며, 로고·메인 네비·유저 칩 세 영역으로 구성됩니다."
        badge="Stable"
        tags={['Navigation', 'Sticky', 'Mega Menu', 'Responsive']}
      >
        <p className="mt-1 max-w-xl text-[13px]" style={{ color: 'var(--bg300)' }}>
          Figma ›{' '}
          <span style={{ color: 'var(--primary)' }}>QupidAI_디자인_v.02</span>
          {' '}node{' '}
          <code
            className="rounded px-1 py-0.5 text-[12px]"
            style={{ background: 'var(--bg700)', color: 'var(--info)' }}
          >
            62:4428
          </code>
        </p>

        {/* Import snippet */}
        <div
          className="mt-5 overflow-hidden rounded-xl border"
          style={{ borderColor: 'var(--bg500)', background: 'var(--bg900)' }}
        >
          <div
            className="border-b px-4 py-2 text-[11px] font-semibold uppercase tracking-wider"
            style={{ borderColor: 'var(--bg700)', color: 'var(--bg400)', background: 'var(--bg800)' }}
          >
            Import
          </div>
          <pre className="px-5 py-3 text-[13px]" style={{ color: 'var(--bg100)' }}>
            <code>{CODE_IMPORT}</code>
          </pre>
        </div>
      </GuideHeader>

      <div className="mb-10 h-px" style={{ background: 'var(--bg600)' }} />

      {/* ── Sections ── */}

      {/* Default */}
      <GuideSection
        title="Default"
        description="기본 GNB입니다. compact=false → px-[120px] (Figma 기준 1440px 레이아웃). 실제 화면에서는 w-full로 늘어납니다."
        previewClassName="p-0 block bg-[#191919]"
        previewOverflowVisible={false}
        preview={<ResponsiveGnb />}
        code={CODE_DEFAULT}
        tabBarBackground="var(--bg800)"
      />

      {/* Active Nav */}
      <GuideSection
        title="Active Navigation"
        description="activeNav prop으로 현재 활성 메뉴를 표시합니다. 해당 항목이 text-white로 강조됩니다."
        previewClassName="p-0 block bg-[#191919]"
        previewOverflowVisible={false}
        preview={<ResponsiveGnb activeNav="고등" />}
        code={CODE_ACTIVE_NAV}
        tabBarBackground="var(--bg800)"
      />

      {/* userName */}
      <GuideSection
        title="User Name (Logged In)"
        description="로그인 후 userName prop으로 우측 프로필 칩에 표시할 이름을 전달합니다."
        previewClassName="p-0 block bg-[#191919]"
        previewOverflowVisible={false}
        preview={<ResponsiveGnb userName="김상은" loggedIn />}
        code={CODE_USER_NAME}
        tabBarBackground="var(--bg800)"
      />

      {/* Logged out */}
      <GuideSection
        title="Logged Out — 로그인"
        description="loggedIn={false} — PC: 우측 흰색 「로그인」 pill 클릭 시 LoginModal. Mobile: 메뉴 하단 「로그인 하기」 → LoginPage 전체 화면. 로그인 완료 후 프로필 칩으로 전환됩니다."
        previewClassName="p-0 block bg-[#191919]"
        previewOverflowVisible
        preview={<ResponsiveGnb loggedIn={false} userName="김상은" />}
        code={CODE_LOGGED_OUT}
        tabBarBackground="var(--bg800)"
      />

      {/* Mega Menu Sub-item Styles */}
      <GuideSection
        title="Mega Menu 소메뉴 스타일"
        description="메가 메뉴 소메뉴 항목의 스타일 종류입니다. ① 헤더 타이틀(회색, 학년 Pill 옵션) ② 기본 항목(흰색) ③ 호버 시 --primary 강조 ④ NEW 배지. 각 항목에 thumb을 지정하면 호버 시 우측 썸네일·텍스트가 해당 항목으로 교체됩니다."
        previewClassName="p-0 block bg-[#191919]"
        previewOverflowVisible={false}
        preview={
          <div className="w-full p-[28px]" style={{ background: 'var(--bg900)' }}>
            <div className="flex items-start gap-[24px]">
              <span className="text-[24px] font-bold leading-tight" style={{ color: 'var(--wh100)' }}>고등</span>
              <div className="w-px self-stretch mt-[3px]" style={{ background: 'var(--wh10)' }} />
              <div className="flex flex-col gap-[20px] pl-[8px]">
                {/* 헤더 타이틀 */}
                <div className="flex flex-col gap-[8px]">
                  <span className="text-[12px] font-medium" style={{ color: 'var(--bg200)' }}>헤더 타이틀</span>
                  <span className="text-[14px]" style={{ color: 'var(--wh80)' }}>탐구보고서 AIP</span>
                </div>
                {/* 학년 Pill 헤더 + Hover(primary) */}
                <div className="flex flex-col gap-[8px]">
                  <span className="flex items-center gap-[6px] text-[12px] font-medium" style={{ color: 'var(--bg200)' }}>
                    <span className="rounded-full border px-[6px] py-[1px] text-[10px] font-medium leading-none" style={{ borderColor: 'var(--wh20)', color: 'var(--wh60)' }}>고1·2</span>
                    베이스 캠프
                  </span>
                  <span className="text-[14px] font-semibold" style={{ color: 'var(--primary)' }}>탐구보고서 AIP</span>
                </div>
                {/* NEW 배지 */}
                <div className="flex flex-col gap-[8px]">
                  <span className="flex items-center gap-[6px] text-[14px]" style={{ color: 'var(--wh80)' }}>
                    탐구보고서 AIP
                    <span className="rounded-[3px] px-[5px] py-[2px] text-[10px] font-bold leading-none" style={{ background: 'var(--primary)', color: 'white' }}>NEW</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        }
        code={CODE_SUBITEM}
        tabBarBackground="var(--bg800)"
      />

      {/* Full Usage */}
      <GuideSection
        title="Full Usage Example"
        description="페이지 최상단에 sticky로 배치하는 전체 사용 예시입니다. pt-[48px]로 GNB 높이만큼 오프셋을 줍니다."
        previewClassName="p-0 block bg-[#191919] overflow-hidden"
        previewOverflowVisible={false}
        preview={
          <div className="w-full">
            <ResponsiveGnb userName="김상은" activeNav="고등" />
            <div
              className="flex h-[72px] items-center justify-center text-[13px]"
              style={{ color: 'var(--bg300)' }}
            >
              ↑ GNB sticky — 아래 콘텐츠 영역
            </div>
          </div>
        }
        code={CODE_FULL_USAGE}
        tabBarBackground="var(--bg800)"
      />

      {/* ── Figma Spec ── */}
      <section className="mb-12">
        <h3 className="mb-1 text-[15px] font-semibold tracking-tight" style={{ color: 'var(--wh100)' }}>
          Figma Spec
        </h3>
        <p className="mb-4 text-sm leading-6" style={{ color: 'var(--bg200)' }}>
          피그마 노드에서 추출한 정확한 스펙 값입니다.
        </p>
        <div className="overflow-hidden rounded-xl border" style={{ borderColor: 'var(--bg500)' }}>
          <table className="w-full text-sm">
            <thead>
              <tr style={{ background: 'var(--bg800)', borderBottom: '1px solid var(--bg500)' }}>
                {['Property', 'Value', 'Note'].map((h) => (
                  <th
                    key={h}
                    className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider"
                    style={{ color: 'var(--bg300)' }}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody style={{ background: 'var(--bg900)' }}>
              {SPEC_ROWS.map((row) => (
                <tr
                  key={row.property}
                  className="border-b last:border-0"
                  style={{ borderColor: 'var(--bg700)' }}
                >
                  <td className="px-4 py-3 text-[13px]" style={{ color: 'var(--primary)' }}>
                    {row.property}
                  </td>
                  <td className="px-4 py-3 text-[13px] font-mono" style={{ color: 'var(--info)' }}>
                    {row.value}
                  </td>
                  <td className="px-4 py-3 text-[13px]" style={{ color: 'var(--bg100)' }}>
                    {row.note}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* ── API Reference ── */}
      <section className="mb-12">
        <h3 className="mb-1 text-[15px] font-semibold tracking-tight" style={{ color: 'var(--wh100)' }}>
          API Reference
        </h3>
        <p className="mb-4 text-sm leading-6" style={{ color: 'var(--bg200)' }}>
          <code
            className="rounded px-1.5 py-0.5 text-[12px]"
            style={{ background: 'var(--bg700)', color: 'var(--info)' }}
          >
            GnbProps
          </code>{' '}
          인터페이스에 정의된 모든 prop을 나열합니다.
        </p>
        <div className="overflow-hidden rounded-xl border" style={{ borderColor: 'var(--bg500)' }}>
          <table className="w-full text-sm">
            <thead>
              <tr style={{ background: 'var(--bg800)', borderBottom: '1px solid var(--bg500)' }}>
                {['Prop', 'Type', 'Default', 'Description'].map((h) => (
                  <th
                    key={h}
                    className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider"
                    style={{ color: 'var(--bg300)' }}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody style={{ background: 'var(--bg900)' }}>
              {API_ROWS.map((row) => (
                <tr
                  key={row.prop}
                  className="border-b last:border-0"
                  style={{ borderColor: 'var(--bg700)' }}
                >
                  <td className="px-4 py-3 text-[13px]" style={{ color: 'var(--primary)' }}>
                    {row.prop}
                  </td>
                  <td
                    className="px-4 py-3 text-[12px] font-mono leading-relaxed"
                    style={{ color: 'var(--info)' }}
                  >
                    {row.type}
                  </td>
                  <td
                    className="px-4 py-3 text-[13px] font-mono"
                    style={{ color: 'var(--bg200)' }}
                  >
                    {row.def}
                  </td>
                  <td className="px-4 py-3 text-[13px]" style={{ color: 'var(--bg100)' }}>
                    {row.desc}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* ── Usage Notes ── */}
      <section className="mb-12">
        <h3 className="mb-4 text-[15px] font-semibold tracking-tight" style={{ color: 'var(--wh100)' }}>
          Usage Notes
        </h3>
        <div
          className="space-y-3 rounded-xl border p-5"
          style={{ borderColor: 'var(--bg500)', background: 'var(--bg900)' }}
        >
          {[
            {
              icon: '✅',
              text: '실제 프로덕션 GNB(Navbar.tsx)에는 세션·인증 로직이 포함됩니다. 이 컴포넌트는 UI 미리보기/디자인 시스템 전용입니다.',
            },
            {
              icon: '⚠️',
              text: 'compact 모드는 가이드 미리보기 전용입니다. 실제 페이지에서는 compact={false}(기본값)를 사용하세요.',
            },
            {
              icon: '📐',
              text: '상위 컨테이너가 w-full이어야 GNB가 올바르게 늘어납니다. position: sticky를 위해 직계 부모가 overflow-hidden이 되지 않도록 주의하세요.',
            },
            {
              icon: '🎨',
              text: 'backdrop-blur는 Chrome/Safari/Edge에서 동작합니다. Firefox에서는 배경이 rgba(17,17,17,0.5)만 적용됩니다.',
            },
          ].map(({ icon, text }) => (
            <div key={text} className="flex items-start gap-3">
              <span className="shrink-0 text-[16px] leading-6">{icon}</span>
              <p className="text-[13px] leading-6" style={{ color: 'var(--bg100)' }}>
                {text}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
