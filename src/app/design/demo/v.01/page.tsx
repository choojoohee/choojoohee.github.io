'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ArrowRight, Sparkles, BarChart3, FileSpreadsheet, FolderOpen } from 'lucide-react';
import { Gnb } from '../../components/Gnb';
import { Footer } from '../../components/Footer';
import { Badge } from '../../components/Badge';
import { Avatar, AvatarImage, AvatarFallback, AvatarGroup, AvatarGroupCount } from '../../components/Avatar';

// ─── 공통 버튼 ──────────────────────────────────────────────────────────────────
function Btn({
  children,
  variant = 'primary',
  className = '',
}: {
  children: ReactNode;
  variant?: 'primary' | 'ghost';
  className?: string;
}) {
  const base =
    'inline-flex items-center justify-center gap-[6px] rounded-full font-semibold transition-all active:scale-[0.98]';
  if (variant === 'primary') {
    return (
      <button
        type="button"
        className={`${base} ${className}`}
        style={{ background: 'var(--primary)', color: '#fff', boxShadow: '0 6px 20px rgba(124,92,252,0.35)' }}
      >
        {children}
      </button>
    );
  }
  return (
    <button
      type="button"
      className={`${base} ${className}`}
      style={{ background: 'var(--wh10)', color: 'var(--wh90)', border: '1px solid var(--wh20)' }}
    >
      {children}
    </button>
  );
}

// ─── 실제 같은 랜딩/홈 본문 ──────────────────────────────────────────────────────
const FEATURES = [
  { icon: <Sparkles size={22} />, title: 'AI 입시 분석', desc: '모의고사 성적을 AI가 분석해 맞춤 전략을 제안합니다.', color: '#7C5CFC' },
  { icon: <BarChart3 size={22} />, title: '통합 성적 리포트', desc: '여러 시험 결과를 한 화면에서 비교·추적하세요.', color: '#14CA74' },
  { icon: <FileSpreadsheet size={22} />, title: '성적 일괄 등록', desc: '엑셀 업로드로 수백 명의 성적도 한 번에 처리합니다.', color: '#FF6699' },
  { icon: <FolderOpen size={22} />, title: '서비스 보관함', desc: '생성한 모든 리포트를 안전하게 보관하고 공유합니다.', color: '#3B9EFF' },
];

const SERVICES = [
  { tag: '수시', title: '수시 PICK 모의고사 분석', sub: '교과·종합·논술 통합 전략', img: '/qupid-ai/images/banner-512x180-1.png' },
  { tag: '정시', title: '정시 라인업 시뮬레이터', sub: '백분위 기반 합격 예측', img: '/qupid-ai/images/banner-512x180-2.png' },
  { tag: 'NEW', title: '학습관리 대시보드', sub: '학생별 성취도 한눈에', img: '/qupid-ai/images/banner-512x180-3.png' },
];

const AVATARS = [
  '/qupid-ai/avatar/avatar01.svg',
  '/qupid-ai/avatar/avatar02.svg',
  '/qupid-ai/avatar/avatar03.svg',
];

function LandingBody({ mobile = false }: { mobile?: boolean }) {
  const px = mobile ? 'px-[20px]' : 'px-[120px]';

  return (
    <div className="w-full" style={{ background: 'var(--bg)' }}>
      {/* ── Hero ── */}
      <section
        className={`relative w-full overflow-hidden ${px} ${mobile ? 'pt-[40px] pb-[44px]' : 'pt-[64px] pb-[72px]'}`}
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(60% 80% at 70% 0%, rgba(124,92,252,0.28) 0%, transparent 60%), radial-gradient(50% 70% at 10% 30%, rgba(236,72,153,0.16) 0%, transparent 60%)',
          }}
        />
        <div className="relative z-[1] flex flex-col items-start gap-[18px]">
          <span
            className="inline-flex items-center gap-[6px] rounded-full px-[12px] py-[5px] text-[12px] font-semibold"
            style={{ background: 'var(--primary10)', color: 'var(--primary)' }}
          >
            <Sparkles size={13} /> AI 입시 분석 베타 오픈
          </span>
          <h1
            className={`font-bold leading-[1.2] ${mobile ? 'text-[28px]' : 'text-[48px]'}`}
            style={{ color: 'var(--wh100)' }}
          >
            성적을 넣으면,
            <br />
            <span style={{ color: 'var(--primary)' }}>AI가 입시 전략</span>을 그립니다.
          </h1>
          <p
            className={`leading-[1.6] ${mobile ? 'text-[14px]' : 'text-[17px]'}`}
            style={{ color: 'var(--wh60)', maxWidth: mobile ? '100%' : 560 }}
          >
            QupidAI는 모의고사부터 내신까지, 학생 한 명 한 명의 데이터를 분석해
            수시·정시 전략과 합격 가능성을 제시합니다.
          </p>
          <div className={`flex items-center gap-[10px] ${mobile ? 'w-full' : ''}`}>
            <Btn variant="primary" className={`${mobile ? 'flex-1 px-[20px] py-[13px] text-[15px]' : 'px-[24px] py-[13px] text-[15px]'}`}>
              무료로 시작하기 <ArrowRight size={16} />
            </Btn>
            <Btn variant="ghost" className={`${mobile ? 'px-[20px] py-[13px] text-[15px]' : 'px-[24px] py-[13px] text-[15px]'}`}>
              서비스 둘러보기
            </Btn>
          </div>

          {/* social proof */}
          <div className="mt-[10px] flex items-center gap-[12px]">
            <AvatarGroup>
              {AVATARS.map((src, i) => (
                <Avatar key={i} size="default">
                  <AvatarImage src={src} alt="user" />
                  <AvatarFallback>U{i + 1}</AvatarFallback>
                </Avatar>
              ))}
              <AvatarGroupCount count={2890} />
            </AvatarGroup>
            <span className="text-[13px]" style={{ color: 'var(--wh50)' }}>
              이미 <b style={{ color: 'var(--wh80)' }}>2,890명</b>의 선생님이 사용 중이에요
            </span>
          </div>
        </div>
      </section>

      {/* ── Features ── */}
      <section className={`w-full ${px} ${mobile ? 'py-[36px]' : 'py-[56px]'}`}>
        <h2 className={`mb-[6px] font-bold ${mobile ? 'text-[20px]' : 'text-[28px]'}`} style={{ color: 'var(--wh100)' }}>
          하나의 화면에서 모든 입시 업무를
        </h2>
        <p className={`mb-[28px] ${mobile ? 'text-[13px]' : 'text-[15px]'}`} style={{ color: 'var(--wh50)' }}>
          분석부터 리포트, 보관까지 끊김 없이.
        </p>
        <div
          className="grid gap-[14px]"
          style={{ gridTemplateColumns: mobile ? 'repeat(1, 1fr)' : 'repeat(4, 1fr)' }}
        >
          {FEATURES.map((f) => (
            <div
              key={f.title}
              className="rounded-[16px] p-[20px] transition-transform hover:-translate-y-[3px]"
              style={{ background: 'var(--bg900)', border: '1px solid var(--wh10)' }}
            >
              <div
                className="mb-[14px] flex size-[44px] items-center justify-center rounded-[12px]"
                style={{ background: `${f.color}22`, color: f.color }}
              >
                {f.icon}
              </div>
              <h3 className="mb-[6px] text-[16px] font-bold" style={{ color: 'var(--wh90)' }}>{f.title}</h3>
              <p className="text-[13px] leading-[1.6]" style={{ color: 'var(--wh50)' }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Services ── */}
      <section className={`w-full ${px} ${mobile ? 'pb-[40px]' : 'pb-[72px]'}`}>
        <div className="mb-[20px] flex items-end justify-between">
          <h2 className={`font-bold ${mobile ? 'text-[20px]' : 'text-[28px]'}`} style={{ color: 'var(--wh100)' }}>
            인기 서비스
          </h2>
          <button type="button" className="flex items-center gap-[4px] text-[13px]" style={{ color: 'var(--wh60)' }}>
            전체보기 <ArrowRight size={14} />
          </button>
        </div>
        <div
          className="grid gap-[14px]"
          style={{ gridTemplateColumns: mobile ? 'repeat(1, 1fr)' : 'repeat(3, 1fr)' }}
        >
          {SERVICES.map((s) => (
            <div
              key={s.title}
              className="group overflow-hidden rounded-[16px]"
              style={{ background: 'var(--bg900)', border: '1px solid var(--wh10)' }}
            >
              <div
                className="relative h-[140px] w-full overflow-hidden"
                style={{ background: `url(${s.img}) center/cover no-repeat, var(--bg700)` }}
              >
                <span
                  className="absolute left-[12px] top-[12px] rounded-full px-[10px] py-[4px] text-[11px] font-bold"
                  style={{
                    background: s.tag === 'NEW' ? 'var(--primary)' : 'rgba(0,0,0,0.55)',
                    color: '#fff',
                    backdropFilter: 'blur(4px)',
                  }}
                >
                  {s.tag}
                </span>
              </div>
              <div className="p-[16px]">
                <h3 className="mb-[4px] text-[15px] font-bold" style={{ color: 'var(--wh90)' }}>{s.title}</h3>
                <p className="text-[13px]" style={{ color: 'var(--wh50)' }}>{s.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA band ── */}
      <section className={`w-full ${px} ${mobile ? 'pb-[44px]' : 'pb-[80px]'}`}>
        <div
          className={`relative overflow-hidden rounded-[24px] ${mobile ? 'px-[24px] py-[36px]' : 'px-[48px] py-[52px]'}`}
          style={{ background: 'linear-gradient(120deg, #2a1d5e 0%, #4326a8 50%, #7C5CFC 100%)' }}
        >
          <div className="relative z-[1] flex flex-col items-start gap-[16px]">
            <div className="flex items-center gap-[8px]">
              <Badge count={1} variant="neutral" />
              <span className="text-[13px] font-semibold" style={{ color: 'rgba(255,255,255,0.85)' }}>지금 가입하면 첫 리포트 무료</span>
            </div>
            <h2 className={`font-bold leading-[1.25] ${mobile ? 'text-[22px]' : 'text-[34px]'}`} style={{ color: '#fff' }}>
              우리 반 입시 전략, 오늘부터 AI와 함께
            </h2>
            <Btn variant="primary" className={`${mobile ? 'px-[22px] py-[13px] text-[15px]' : 'px-[28px] py-[14px] text-[16px]'}`} >
              무료 체험 시작하기 <ArrowRight size={16} />
            </Btn>
          </div>
        </div>
      </section>
    </div>
  );
}

const MOBILE_BREAKPOINT = 860;

/** 브라우저 실제 폭(F12 반응형 모드 포함)에 따라 GNB/레이아웃이 자동 전환됩니다 */
export default function DesignDemoV01Page() {
  const ref = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(1440);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const mobile = width < MOBILE_BREAKPOINT;

  return (
    <div ref={ref} className="h-dvh w-full overflow-y-auto" style={{ background: 'var(--bg)' }}>
      <div className="sticky top-0 z-20 w-full">
        <Gnb mobile={mobile} userName="김상은" activeNav={mobile ? undefined : '고등'} />
      </div>
      <LandingBody mobile={mobile} />
      <Footer mobile={mobile} />
    </div>
  );
}
