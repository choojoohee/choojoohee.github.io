'use client';

import { useState, useRef, useCallback, useEffect } from 'react';
import { ChevronDown, ChevronLeft, ChevronRight, ChevronUp, Search, Bell, Menu, X, User, Folder, LogOut, Settings, Megaphone, AlarmClock, Play } from 'lucide-react';
import { Avatar, AvatarImage, AvatarFallback } from './Avatar';
import { LoginButton, LoginModal, LoginPage } from './Login';

// ─── Types ────────────────────────────────────────────────────────────────────
const NAV_ITEMS = ['중등', '고등', '서비스 결제', '퍼플 라운지', '고객지원'] as const;
type NavLabel = (typeof NAV_ITEMS)[number];

interface ThumbCard { gradient: string; title: string; description: string; badge?: 'AD' | 'NEW'; }
/** 소메뉴 항목 — thumb 지정 시 호버하면 우측 썸네일/텍스트가 해당 항목으로 교체됨 */
interface SubItem { label: string; badge?: 'NEW' | 'EVENT'; highlight?: boolean; thumb?: ThumbCard; }
/** 소메뉴 그룹 — header(헤더 타이틀) + 선택적 pill(학년 배지) */
interface SubGroup { header?: string; pill?: string; items: SubItem[]; }
interface MegaMenu { title: string; groups: SubGroup[]; single?: ThumbCard; multi?: ThumbCard[]; }

// ─── 썸네일 그라데이션 프리셋 ──────────────────────────────────────────────────
const G_PURPLE = 'linear-gradient(135deg,#2A1FA8 0%,#7C5CFC 60%,#A78BFA 100%)';
const G_BLUE = 'linear-gradient(135deg,#050b1f 0%,#0d1b5e 50%,#1a2d8e 100%)';
const G_TEAL = 'linear-gradient(135deg,#0e3a3a 0%,#1f7a6e 100%)';
const G_PINK = 'linear-gradient(135deg,#5b1f6e 0%,#b14fd6 100%)';
const G_AMBER = 'linear-gradient(135deg,#B91C1C 0%,#EA580C 40%,#FBBF24 100%)';

// ─── Mega menu data ───────────────────────────────────────────────────────────
const MEGA_MENUS: Record<NavLabel, MegaMenu> = {
  '고등': {
    title: '고등',
    groups: [
      {
        header: '학생부 성장 솔루션',
        pill: '고1·2',
        items: [
          { label: '탐구보고서', thumb: { gradient: G_PURPLE, title: '탐구보고서 AIP', description: 'AI가 주제 선정부터 보고서 완성까지 도와드려요.' } },
          { label: '과제물 스마트 요약', thumb: { gradient: G_TEAL, title: '과제물 스마트 요약', description: '긴 과제물을 핵심만 빠르게 요약해 드려요.' } },
        ],
      },
      {
        header: '입시 파이널 캠프',
        pill: '고3',
        items: [
          { label: '학생부 맞춤 면접', thumb: { gradient: G_BLUE, title: '학생부 맞춤 면접', description: '내 생기부 기반 예상 면접 질문을 생성해요.' } },
          { label: '수시 Pick', badge: 'NEW', thumb: { gradient: G_PURPLE, badge: 'NEW', title: '수시 Pick', description: '교과·종합·논술 전형을 한 번에 분석해요.' } },
          { label: '정시 Pick', thumb: { gradient: G_BLUE, title: '정시 Pick', description: '모의고사 성적으로 정시 합격 가능성을 진단해요.' } },
        ],
      },
      {
        header: '컨설팅 라운지',
        items: [
          { label: 'AI 컨설팅', thumb: { gradient: G_PINK, title: 'AI 컨설팅', description: '24시간 AI가 입시 전략을 상담해 드려요.' } },
          { label: '전문가 컨설팅', thumb: { gradient: G_AMBER, title: '전문가 컨설팅', description: '현직 입시 전문가와 1:1로 상담하세요.' } },
        ],
      },
      {
        header: '무료 서비스',
        items: [
          { label: '대학별 챗봇', thumb: { gradient: G_TEAL, title: '대학별 챗봇', description: '관심 대학 정보를 챗봇으로 바로 물어보세요.' } },
        ],
      },
    ],
    single: { gradient: G_PURPLE, badge: 'AD', title: '고등 회원가입 이벤트', description: '회원가입하고 탐구보고서 5,000원 쿠폰 받자!' },
  },
  '중등': {
    title: '중등',
    groups: [
      {
        header: '특목고 파이널 캠프',
        pill: '중1·2·3',
        items: [
          { label: '학생부 맞춤 면접', thumb: { gradient: G_BLUE, title: '학생부 맞춤 면접', description: '특목고 대비 예상 면접 질문을 생성해요.' } },
          { label: '자소서 생성', thumb: { gradient: G_PURPLE, title: '자소서 생성', description: 'AI가 나만의 자기소개서 초안을 작성해 드려요.' } },
          { label: '자소서 맞춤 면접', highlight: true, thumb: { gradient: G_BLUE, badge: 'NEW', title: '자소서 맞춤 면접', description: '자기소개서 기반 맞춤 면접 예상 질문을 생성해요.' } },
        ],
      },
    ],
    single: { gradient: G_BLUE, badge: 'NEW', title: '자소서 맞춤 면접', description: '자기소개서 맞춤 면접 예상 질문을 생성' },
  },
  '서비스 결제': {
    title: '서비스 결제',
    groups: [
      {
        header: '결제 통합 관리',
        items: [
          { label: '패키지 상품', badge: 'EVENT', thumb: { gradient: G_PURPLE, title: '패키지 상품', description: '필요한 서비스를 묶어 더 저렴하게 이용하세요.' } },
          { label: '서비스 결제', thumb: { gradient: G_BLUE, title: '서비스 결제', description: '원하는 서비스를 개별 결제할 수 있어요.' } },
          { label: '선물하기', thumb: { gradient: G_PINK, title: '선물하기', description: '친구·자녀에게 큐피드 서비스를 선물하세요.' } },
        ],
      },
      {
        header: '결제 및 사용내역 통합 관리',
        items: [
          { label: '카드 등록 및 취소', thumb: { gradient: G_TEAL, title: '카드 등록 및 취소', description: '결제 수단을 안전하게 등록·관리하세요.' } },
          { label: '환불', thumb: { gradient: G_AMBER, title: '환불 신청', description: '결제 내역 확인과 환불을 한곳에서 처리해요.' } },
        ],
      },
    ],
    single: { gradient: G_AMBER, title: '도움이 필요하신가요?', description: '실시간으로 AI가 궁금한 점을 답변해 드려요.' },
  },
  '퍼플 라운지': {
    title: '퍼플 라운지',
    groups: [
      { items: [{ label: '이벤트' }, { label: '퍼플 패밀리 후기' }] },
    ],
    multi: [
      { gradient: 'linear-gradient(135deg,#1e3a5f 0%,#2d6a9f 100%)', title: '[퍼플 1기] 서울대 영재원 합격!', description: '중1 학생 서울대 시흥 영재원 융합과정 합격 소식!' },
      { gradient: 'linear-gradient(135deg,#3B2FCE 0%,#7C5CFC 100%)', badge: 'AD', title: '고등 회원가입 이벤트', description: '회원가입하고 탐구보고서 5,000원 쿠폰 받자!' },
      { gradient: 'linear-gradient(135deg,#2c1654 0%,#7c3aed 100%)', title: '선착순 100명 무료체험', description: '정시적 무료체험 해보고 내가 원하는 대학 가져...' },
    ],
  },
  '고객지원': {
    title: '고객지원',
    groups: [
      { items: [{ label: '공지사항' }, { label: '자주 묻는 질문' }, { label: '1:1 문의' }] },
    ],
    single: { gradient: G_AMBER, title: '도움이 필요하신가요?', description: '실시간으로 AI가 궁금한 점을 답변해 드려요.' },
  },
};

// ─── Helpers ─────────────────────────────────────────────────────────────────
function ItemBadge({ type }: { type: 'NEW' | 'EVENT' }) {
  return (
    <span
      className="rounded-[3px] px-[5px] py-[2px] text-[10px] font-bold leading-none"
      style={type === 'NEW'
        ? { background: 'var(--primary)', color: 'white' }
        : { background: '#F59E0B', color: 'white' }}
    >
      {type}
    </span>
  );
}

function ThumbBadge({ type }: { type: 'AD' | 'NEW' }) {
  return (
    <span
      className="absolute top-[8px] right-[8px] rounded-[4px] px-[6px] py-[2px] text-[10px] font-bold leading-none"
      style={type === 'AD'
        ? { background: 'rgba(0,0,0,0.55)', color: 'rgba(255,255,255,0.8)' }
        : { background: 'var(--primary)', color: 'white' }}
    >
      {type}
    </span>
  );
}

// ─── Props ────────────────────────────────────────────────────────────────────
export interface GnbProps {
  /** 로그인한 사용자 이름 (기본값: '큐피드') */
  userName?: string;
  /** 활성 nav 항목 레이블 */
  activeNav?: NavLabel;
  /** compact 모드: px-[24px] (좁은 미리보기용), 기본값 false → px-[120px] */
  compact?: boolean;
  /** mobile 모드: 햄버거 메뉴, 375px 기준 */
  mobile?: boolean;
  /** 로그인 상태 — false면 PC 우측 로그인 버튼, mobile 하단 로그인 CTA */
  loggedIn?: boolean;
  /** 로그인 상태 변경 콜백 (가이드·프리뷰 연동) */
  onLoggedInChange?: (loggedIn: boolean) => void;
  /** 추가 Tailwind 클래스 */
  className?: string;
}

// ─── Mock profile data ────────────────────────────────────────────────────────
const MOCK_PROFILES = [
  { id: 1, name: '큐피드', role: '3학년 2반', avatar: '/qupid-ai/avatar/avatar01.svg' },
  { id: 2, name: '프시케', role: '학습반', avatar: '/qupid-ai/avatar/avatar02.svg' },
  { id: 3, name: '테스트', role: '열공그룹', avatar: '/qupid-ai/avatar/avatar03.svg' },
];

// ─── 프로필 아바타 (디자인 시스템 Avatar 컴포넌트 사용) ────────────────────────
function ProfileAvatar({ src, fallback, px = 36 }: { src?: string; fallback: string; px?: number }) {
  return (
    <Avatar color="var(--bg500)" style={{ width: px, height: px }}>
      {src && <AvatarImage src={src} alt={fallback} />}
      <AvatarFallback>{fallback}</AvatarFallback>
    </Avatar>
  );
}

function CoinIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden>
      <circle cx="8" cy="8" r="8" fill="var(--primary)" />
      <text x="8" y="12" textAnchor="middle" fill="white" fontSize="9" fontWeight="700" fontFamily="sans-serif">P</text>
    </svg>
  );
}

// 프로필 드롭다운/팝오버 공통 내용 (PC 드롭다운 · 모바일 하단 팝오버 공용)
function ProfilePanelContent({
  selectedProfile,
  setSelectedProfile,
  onLogout,
}: {
  selectedProfile: number;
  setSelectedProfile: (id: number) => void;
  onLogout?: () => void;
}) {
  return (
    <>
      {/* 보유 포인트 */}
      <div
        className="flex items-center justify-between px-[16px] py-[14px]"
        style={{ borderBottom: '1px solid var(--wh10)' }}
      >
        <span className="text-[13px]" style={{ color: 'var(--wh60)' }}>보유 포인트</span>
        <div className="flex items-center gap-[5px]">
          <CoinIcon size={15} />
          <span className="text-[14px] font-bold" style={{ color: 'var(--primary)' }}>23,000P</span>
        </div>
      </div>

      {/* 최근 프로필 */}
      <div className="px-[12px] pt-[14px] pb-[10px]">
        <p className="mb-[8px] px-[4px] text-[11px] font-medium" style={{ color: 'var(--wh40)' }}>최근 프로필</p>
        <div className="flex flex-col gap-[2px]">
          {MOCK_PROFILES.map((p) => {
            const sel = p.id === selectedProfile;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => setSelectedProfile(p.id)}
                className="flex items-center gap-[10px] rounded-[12px] px-[10px] py-[8px] text-left transition-colors hover:bg-white/[0.05]"
                style={{ background: sel ? 'var(--primary15, rgba(124,92,252,0.15))' : 'transparent' }}
              >
                <span
                  className="size-[20px] shrink-0 rounded-full flex items-center justify-center"
                  style={{
                    background: sel ? 'var(--primary)' : 'transparent',
                    border: sel ? 'none' : '2px solid var(--wh25, rgba(255,255,255,0.25))',
                  }}
                >
                  {sel && (
                    <svg width="11" height="9" viewBox="0 0 11 9" fill="none" aria-hidden>
                      <path d="M1 4l3 3 6-6" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </span>
                <ProfileAvatar src={p.avatar} fallback={p.name.slice(0, 1)} px={32} />
                <div className="min-w-0 flex-1">
                  <p className="text-[14px] font-semibold leading-tight" style={{ color: 'var(--wh100)' }}>{p.name}</p>
                  <p className="text-[11px] leading-tight" style={{ color: 'var(--wh45, rgba(255,255,255,0.45))' }}>{p.role}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 프로필 관리하기 */}
      <div className="px-[12px] pb-[12px]">
        <button
          type="button"
          className="flex w-full items-center justify-center gap-[6px] rounded-[10px] py-[10px] text-[13px] font-medium transition-colors hover:bg-white/[0.12]"
          style={{ background: 'var(--wh08, rgba(255,255,255,0.08))', color: 'var(--wh70)' }}
        >
          <User size={14} />
          프로필 관리하기
        </button>
      </div>

      {/* 마이페이지 / 보관함 / 로그아웃 */}
      <div className="grid grid-cols-3" style={{ borderTop: '1px solid var(--wh10)' }}>
        {[
          { label: '마이페이지', icon: <User size={16} />, color: 'var(--wh80)' },
          { label: '보관함', icon: <Folder size={16} />, color: 'var(--wh80)' },
          { label: '로그아웃', icon: <LogOut size={16} />, color: '#F87171' },
        ].map(({ label, icon, color }, i) => (
          <button
            key={label}
            type="button"
            onClick={label === '로그아웃' ? onLogout : undefined}
            className="flex flex-col items-center gap-[5px] py-[14px] transition-colors hover:bg-white/[0.05]"
            style={{ color, borderLeft: i > 0 ? '1px solid var(--wh10)' : 'none' }}
          >
            {icon}
            <span className="text-[11px] font-medium">{label}</span>
          </button>
        ))}
      </div>
    </>
  );
}

// ─── 알림 목록 ────────────────────────────────────────────────────────────────
type NotifType = 'point' | 'consult' | 'fail' | 'ad' | 'report' | 'newservice';
interface Notif { id: number; type: NotifType; title: string; time: string; unread: boolean; message: string; }

const MOCK_NOTIFS: Notif[] = [
  { id: 1, type: 'point', title: '정기결제 예정 안내', time: '1시간 전', unread: true, message: '26년 11월 3일에 구입하신 구독권이 26년 12월 3일에 결제 예정입니다.' },
  { id: 2, type: 'consult', title: '전문가 컨설팅', time: '20시간 전', unread: true, message: '전문가 컨설팅에 답변이 왔어요!' },
  { id: 3, type: 'fail', title: '결제 실패 알림', time: '1일 전', unread: true, message: '자동 결제가 실패했습니다. 등록된 결제 수단을 확인해 주세요.' },
  { id: 4, type: 'ad', title: '새내기 이벤트', time: '3일 전', unread: true, message: '족보닷컴에서 새내기 필수 준비물 찾고 5,000원 할인 받아요!' },
  { id: 5, type: 'report', title: '탐구보고서 결제 완료', time: '25.10.24', unread: false, message: '탐구보고서 AIP에 5만원 결제가 완료 되었습니다.' },
  { id: 6, type: 'newservice', title: '신규 서비스 오픈', time: '25.10.24', unread: false, message: "학생, 학부모, 선생님 모두를 위한 '정시 Pick'을 새롭게 오픈했습니다!" },
];

const NOTIF_CAT_OF: Record<NotifType, string> = {
  consult: 'all', ad: 'event', newservice: 'service', point: 'payment', report: 'payment', fail: 'payment',
};
const NOTIF_CATS: { key: string; label: string }[] = [
  { key: 'all', label: '전체' },
  { key: 'event', label: '이벤트' },
  { key: 'service', label: '서비스' },
  { key: 'payment', label: '결제' },
];

function MiniToggle({ on }: { on: boolean }) {
  return (
    <span
      className="relative inline-flex h-[20px] w-[36px] shrink-0 items-center rounded-full transition-colors"
      style={{ background: on ? 'var(--primary)' : 'var(--wh20, rgba(255,255,255,0.2))' }}
    >
      <span
        className="absolute size-[16px] rounded-full bg-white transition-transform duration-200"
        style={{ transform: on ? 'translateX(18px)' : 'translateX(2px)' }}
      />
    </span>
  );
}

function NotifIcon({ type }: { type: NotifType }) {
  const base = 'flex size-[28px] shrink-0 items-center justify-center rounded-full';
  const style = { background: 'var(--bg500)', color: 'var(--wh60)' } as React.CSSProperties;
  if (type === 'ad') return <span className={base} style={style}><span className="text-[9px] font-bold">AD</span></span>;
  if (type === 'point' || type === 'report') return <span className={base} style={style}><span className="text-[12px] font-bold">₩</span></span>;
  const Icon = type === 'consult' ? Bell : type === 'fail' ? AlarmClock : Megaphone;
  return <span className={base} style={style}><Icon size={14} /></span>;
}

function NotificationPanel({ mobile = false }: { mobile?: boolean }) {
  const [items, setItems] = useState<Notif[]>(MOCK_NOTIFS);
  const [filterOpen, setFilterOpen] = useState(false);
  const [enabled, setEnabled] = useState<Set<string>>(new Set(['all', 'event', 'service', 'payment']));
  const [catOpen, setCatOpen] = useState(false);
  const [activeCat, setActiveCat] = useState('all');
  const toggleCat = (k: string) =>
    setEnabled((prev) => {
      const next = new Set(prev);
      if (next.has(k)) next.delete(k); else next.add(k);
      return next;
    });
  const activeCatLabel = activeCat === 'all' ? '알림 전체' : (NOTIF_CATS.find((c) => c.key === activeCat)?.label ?? '알림 전체');
  const visible = items.filter((n) => {
    const cat = NOTIF_CAT_OF[n.type];
    return (activeCat === 'all' || cat === activeCat) && enabled.has(cat);
  });
  return (
    <div className={`flex flex-col ${mobile ? 'h-full min-h-0' : ''}`} style={{ background: mobile ? 'var(--bg)' : 'transparent' }}>
      {/* 헤더 */}
      <div className="relative flex items-center justify-between px-[16px] py-[13px]" style={{ borderBottom: '1px solid var(--wh10)' }}>
        <div className="relative">
          <button
            type="button"
            onClick={() => setCatOpen((v) => !v)}
            className="flex items-center gap-[4px] text-[15px] font-bold"
            style={{ color: 'var(--wh100)' }}
          >
            {activeCatLabel}
            <ChevronDown
              size={16}
              className="opacity-60 transition-transform duration-200"
              style={{ transform: catOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
            />
          </button>

          {/* 카테고리 단일 선택 드롭다운 */}
          {catOpen && (
            <>
              <div className="fixed inset-0 z-[5]" onClick={() => setCatOpen(false)} aria-hidden />
              <div
                className="absolute left-0 top-[calc(100%+8px)] z-[10] w-[150px] rounded-[14px] p-[6px]"
                style={{ background: 'var(--bg500)', border: '1px solid var(--wh10)', boxShadow: '0 10px 30px rgba(0,0,0,0.4)' }}
              >
                {NOTIF_CATS.map((c) => {
                  const sel = activeCat === c.key;
                  return (
                    <button
                      key={c.key}
                      type="button"
                      onClick={() => { setActiveCat(c.key); setCatOpen(false); }}
                      className="flex w-full items-center rounded-[10px] px-[12px] py-[9px] transition-colors hover:bg-white/[0.05]"
                    >
                      <span className="text-[14px]" style={{ color: sel ? 'var(--wh100)' : 'var(--wh45, rgba(255,255,255,0.45))', fontWeight: sel ? 700 : 400 }}>{c.label}</span>
                    </button>
                  );
                })}
              </div>
            </>
          )}
        </div>
        <div className="flex items-center gap-[6px]">
          <button
            type="button"
            onClick={() => setItems((prev) => prev.map((n) => ({ ...n, unread: false })))}
            className="rounded-full px-[10px] py-[4px] text-[12px] transition-colors hover:bg-white/[0.06]"
            style={{ border: '1px solid var(--wh15, rgba(255,255,255,0.15))', color: 'var(--wh70)' }}
          >
            모두 읽음
          </button>
          <div className="relative">
            <button
              type="button"
              onClick={() => setFilterOpen((v) => !v)}
              className="flex size-[28px] items-center justify-center rounded-full transition-colors hover:bg-white/[0.08]"
              style={{ color: filterOpen ? 'var(--wh100)' : 'var(--wh50)' }}
              aria-label="알림 설정"
            >
              <Settings size={16} />
            </button>

            {/* 카테고리 필터 드롭다운 */}
            {filterOpen && (
              <>
                <div className="fixed inset-0 z-[5]" onClick={() => setFilterOpen(false)} aria-hidden />
                <div
                  className="absolute right-0 top-[calc(100%+8px)] z-[10] w-[160px] rounded-[14px] p-[6px]"
                  style={{ background: 'var(--bg500)', border: '1px solid var(--wh10)', boxShadow: '0 10px 30px rgba(0,0,0,0.4)' }}
                >
                  {NOTIF_CATS.map((c) => {
                    const on = enabled.has(c.key);
                    return (
                      <button
                        key={c.key}
                        type="button"
                        onClick={() => toggleCat(c.key)}
                        className="flex w-full items-center justify-between rounded-[10px] px-[10px] py-[8px] transition-colors hover:bg-white/[0.05]"
                      >
                        <span className="text-[13px]" style={{ color: on ? 'var(--wh100)' : 'var(--wh45, rgba(255,255,255,0.45))', fontWeight: on ? 600 : 400 }}>{c.label}</span>
                        <MiniToggle on={on} />
                      </button>
                    );
                  })}
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* 리스트 */}
      <div
        className={`flex flex-col gap-[8px] overflow-y-auto scrollbar-hide p-[12px] ${mobile ? 'flex-1 min-h-0' : ''}`}
        style={{ maxHeight: mobile ? undefined : 420 }}
      >
        {visible.map((n) => (
          <div
            key={n.id}
            className="group relative rounded-[12px] px-[14px] py-[12px] transition-colors"
            style={{ background: 'var(--bg600)' }}
          >
            <div className="flex items-start gap-[10px]">
              <NotifIcon type={n.type} />
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-[8px]">
                  <span className="truncate text-[13px]" style={{ color: 'var(--wh45, rgba(255,255,255,0.45))' }}>{n.title}</span>
                  <span className="flex shrink-0 items-center gap-[4px]">
                    <span className="text-[11px]" style={{ color: 'var(--wh40)' }}>{n.time}</span>
                    {n.unread && <span className="size-[5px] rounded-full" style={{ background: '#FF5C5C' }} />}
                  </span>
                </div>
                <p className="mt-[4px] text-[14px] leading-[20px]" style={{ color: n.unread ? 'var(--wh100)' : 'var(--wh55, rgba(255,255,255,0.55))' }}>{n.message}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setItems((prev) => prev.filter((x) => x.id !== n.id))}
              className="absolute right-[8px] top-1/2 flex size-[24px] -translate-y-1/2 items-center justify-center rounded-full opacity-0 transition-opacity group-hover:opacity-100"
              style={{ background: 'var(--bg1000)', color: 'var(--wh60)', border: '1px solid var(--wh10)' }}
              aria-label="알림 삭제"
            >
              <X size={13} />
            </button>
          </div>
        ))}
        {visible.length === 0 && (
          <p className="py-[40px] text-center text-[13px]" style={{ color: 'var(--wh40)' }}>알림이 없습니다.</p>
        )}
      </div>
    </div>
  );
}

// ─── AI 상담 챗봇 ──────────────────────────────────────────────────────────────
const CHAT_FAQS: { cat: string; q: string }[] = [
  { cat: '이용방법', q: '결제는 했는데 어떻게 쓰나요?' },
  { cat: '이벤트', q: '이벤트 쿠폰 코드는 어디서 등록하나요?' },
  { cat: '결제 문의', q: '카드 정보를 변경하고 싶어요.' },
  { cat: '환불 문의', q: '남은 포인트는 어떻게 환불하나요?' },
  { cat: '서비스 품질', q: '정시 Pick에서 대학이 안나와요' },
  { cat: '단체', q: '단체 가입했는데, 개설은 뭐에요?' },
];

function ChatCta() {
  return (
    <div className="self-stretch rounded-[14px] px-[14px] py-[11px] text-[13px] leading-[19px]" style={{ background: 'var(--primary)', color: 'white' }}>
      정확한 답변이 필요하신가요? <span className="font-semibold underline underline-offset-2">1:1문의 하기</span>
    </div>
  );
}

function ChatResultCard({ title }: { title: string }) {
  return (
    <div className="self-stretch" style={{ borderTop: '1px solid var(--wh08, rgba(255,255,255,0.08))', paddingTop: 14 }}>
      <p className="text-[14px] font-bold" style={{ color: 'var(--wh100)' }}>{title}</p>
      <p className="mt-[4px] text-[12px] leading-[18px]" style={{ color: 'var(--wh50)' }}>
        수능 성적표만으로 가장 유리한 대학과 정시 지원 전략을 설계해볼 수 있어요.
      </p>
      <div className="mt-[8px] flex items-center gap-[14px]">
        <a className="cursor-pointer text-[12px] font-medium" style={{ color: 'var(--primary)' }}>더 알아보기 &gt;</a>
        <a className="cursor-pointer text-[12px] font-medium" style={{ color: 'var(--primary)' }}>결제하기 &gt;</a>
      </div>
    </div>
  );
}

function ChatbotPanel({ mobile = false, onClose }: { mobile?: boolean; onClose?: () => void }) {
  return (
    <div className="flex h-full flex-col" style={{ background: 'var(--bg)' }}>
      {/* 헤더 */}
      <div className="flex h-[48px] shrink-0 items-center justify-between px-[10px]" style={{ borderBottom: '1px solid var(--wh10)' }}>
        {mobile ? (
          <button type="button" onClick={onClose} className="flex size-[32px] items-center justify-center rounded-full transition-colors hover:bg-white/[0.08]" style={{ color: 'var(--wh80)' }} aria-label="뒤로">
            <ChevronLeft size={20} />
          </button>
        ) : (
          <span className="pl-[6px] text-[15px] font-bold" style={{ color: 'var(--wh100)' }}>AI 상담</span>
        )}
        <button type="button" onClick={onClose} className="flex size-[32px] items-center justify-center rounded-full transition-colors hover:bg-white/[0.08]" style={{ color: 'var(--wh60)' }} aria-label="닫기">
          <X size={18} />
        </button>
      </div>

      {/* 본문 */}
      <div className="flex flex-1 min-h-0 flex-col gap-[12px] overflow-y-auto scrollbar-hide px-[16px] py-[16px]">
        {/* FAQ 헤더 */}
        <div className="flex items-center justify-between">
          <span className="text-[13px] font-medium" style={{ color: 'var(--wh55, rgba(255,255,255,0.55))' }}>자주 묻는 질문 리스트</span>
          <button type="button" className="rounded-full border px-[10px] py-[3px] text-[11px] transition-colors hover:bg-white/[0.06]" style={{ borderColor: 'var(--wh15, rgba(255,255,255,0.15))', color: 'var(--wh60)' }}>전체보기</button>
        </div>

        {/* FAQ 목록 */}
        {CHAT_FAQS.map((f) => (
          <button
            key={f.q}
            type="button"
            className="self-start max-w-[88%] rounded-[14px] rounded-tl-[4px] px-[14px] py-[10px] text-left text-[13px] leading-[18px] transition-colors hover:bg-white/[0.1]"
            style={{ background: 'var(--wh08, rgba(255,255,255,0.08))', color: 'var(--wh90)' }}
          >
            <span className="font-semibold" style={{ color: 'var(--primary)' }}>[{f.cat}]</span> {f.q}
          </button>
        ))}

        <ChatCta />

        {/* 사용자 질문 */}
        <div className="self-end max-w-[82%] rounded-[14px] rounded-tr-[4px] px-[14px] py-[10px] text-[13px] leading-[18px]" style={{ background: 'var(--wh12, rgba(255,255,255,0.12))', color: 'var(--wh100)' }}>
          정시 Pick 은 어떻게 사용하나요?
        </div>

        {/* 봇 응답 */}
        <div className="self-start max-w-[88%] rounded-[14px] rounded-tl-[4px] px-[14px] py-[10px] text-[13px] leading-[18px]" style={{ background: 'var(--wh08, rgba(255,255,255,0.08))', color: 'var(--wh90)' }}>
          10개의 검색 결과를 가져왔어요.
        </div>

        {/* 영상 결과 카드 */}
        <div className="self-stretch">
          <div className="relative w-full overflow-hidden rounded-[12px]" style={{ aspectRatio: '16 / 9', background: 'radial-gradient(120% 120% at 30% 20%, #3b2a6b 0%, #150f2b 60%, #0a0716 100%)' }}>
            <span className="absolute inset-0 flex items-center justify-center">
              <span className="flex size-[44px] items-center justify-center rounded-full" style={{ background: 'rgba(255,255,255,0.85)' }}>
                <Play size={18} fill="#111111" stroke="#111111" />
              </span>
            </span>
          </div>
          <p className="mt-[10px] text-[14px] font-bold" style={{ color: 'var(--wh100)' }}>정시 Pick 이용방법 영상</p>
          <p className="mt-[4px] text-[12px] leading-[18px]" style={{ color: 'var(--wh50)' }}>
            수능 성적표만으로 가장 유리한 대학과 정시 지원 전략을 설계해볼 수 있어요.
          </p>
          <a className="mt-[8px] inline-block cursor-pointer text-[12px] font-medium" style={{ color: 'var(--primary)' }}>유튜브 영상 보러 가기 &gt;</a>
        </div>

        <ChatResultCard title="정시 Pick" />
        <ChatResultCard title="정시 Pick 이용후기" />

        <ChatCta />

        {/* 사용자 질문 2 */}
        <div className="self-end max-w-[82%] rounded-[14px] rounded-tr-[4px] px-[14px] py-[10px] text-[13px] leading-[18px]" style={{ background: 'var(--wh12, rgba(255,255,255,0.12))', color: 'var(--wh100)' }}>
          학교에서 300만원을 받았는데 학생들을 위해 서비스를 이용하고 싶은데 뭘 써야할지 모르겠어!
        </div>

        {/* 봇 응답 (로그인 유도) */}
        <div className="self-start max-w-[88%] rounded-[14px] rounded-tl-[4px] px-[14px] py-[10px] text-[13px] leading-[18px]" style={{ background: 'var(--wh08, rgba(255,255,255,0.08))', color: 'var(--wh90)' }}>
          단체회원 확인 후 답변이 가능해요. 정확한 답변을 위해서는 로그인 해주세요.
          <a className="mt-[6px] block cursor-pointer text-[12px] font-medium" style={{ color: 'var(--primary)' }}>로그인하러가기 &gt;</a>
        </div>
      </div>

      {/* 입력창 */}
      <div className="shrink-0 px-[12px] py-[12px]" style={{ borderTop: '1px solid var(--wh10)' }}>
        <div className="flex items-center gap-[8px] rounded-full px-[14px] py-[10px]" style={{ background: 'var(--wh08, rgba(255,255,255,0.08))' }}>
          <Search size={16} style={{ color: 'var(--wh50)' }} />
          <input
            type="text"
            placeholder="무엇이든 질문하면 AI가 답변해 드려요!"
            className="min-w-0 flex-1 bg-transparent text-[13px] outline-none placeholder:text-white/40"
            style={{ color: 'var(--wh90)' }}
          />
        </div>
      </div>
    </div>
  );
}

export function Gnb({
  userName = '큐피드',
  activeNav,
  compact = false,
  mobile = false,
  loggedIn = true,
  onLoggedInChange,
  className,
}: GnbProps) {
  const [isLoggedIn, setIsLoggedIn] = useState(loggedIn);
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [mobileLoginOpen, setMobileLoginOpen] = useState(false);
  const [hoveredMenu, setHoveredMenu] = useState<NavLabel | null>(null);
  type MobileView = 'closed' | 'main' | 'sub';
  const [mobileView, setMobileView] = useState<MobileView>('closed');
  const [mobileSelectedNav, setMobileSelectedNav] = useState<NavLabel | null>(null);
  const [profileOpen, setProfileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [selectedProfile, setSelectedProfile] = useState(1);
  const [hoveredThumb, setHoveredThumb] = useState<ThumbCard | null>(null);
  const [hoveredItemKey, setHoveredItemKey] = useState<string | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setIsLoggedIn(loggedIn);
  }, [loggedIn]);

  const handleLoginSuccess = useCallback(() => {
    setIsLoggedIn(true);
    onLoggedInChange?.(true);
    setLoginModalOpen(false);
    setMobileLoginOpen(false);
    setProfileOpen(false);
  }, [onLoggedInChange]);

  const handleLogout = useCallback(() => {
    setIsLoggedIn(false);
    onLoggedInChange?.(false);
    setProfileOpen(false);
  }, [onLoggedInChange]);

  const openPcLogin = useCallback(() => {
    setLoginModalOpen(true);
    setProfileOpen(false);
    setNotifOpen(false);
    setChatOpen(false);
  }, []);

  const openMobileLogin = useCallback(() => {
    setMobileView('closed');
    setMobileSelectedNav(null);
    setMobileLoginOpen(true);
    setProfileOpen(false);
    setNotifOpen(false);
  }, []);

  const clearClose = useCallback(() => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
  }, []);

  const scheduleClose = useCallback(() => {
    closeTimer.current = setTimeout(() => setHoveredMenu(null), 150);
  }, []);

  const openMenu = useCallback((label: NavLabel) => {
    clearClose();
    setHoveredMenu(label);
    setHoveredThumb(null);
    setHoveredItemKey(null);
  }, [clearClose]);

  const px = mobile ? 'px-[16px]' : compact ? 'px-[24px]' : 'px-[120px]';
  const menuData = hoveredMenu ? MEGA_MENUS[hoveredMenu] : null;
  // 호버 중인 항목 썸네일 우선, 없으면 메뉴 기본 single
  const activeThumb = hoveredThumb ?? menuData?.single ?? null;

  return (
    <div
      className={`relative h-[48px] w-full shrink-0 flex items-center justify-between border-b ${px} ${className ?? ''}`}
      style={{
        borderColor: 'var(--wh10)',
        zIndex: 50,
      }}
    >
      {/* 반투명 blur 배경 — 별도 레이어로 분리(루트에 backdrop-filter를 두면
          모바일 풀스크린 오버레이의 fixed가 헤더 박스에 갇혀버림) */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'rgba(17,17,17,0.5)',
          backdropFilter: 'blur(50px)',
          WebkitBackdropFilter: 'blur(50px)',
        }}
      />

      {/* ── Logo ── */}
      <div className="relative z-[1] flex items-center shrink-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/qupid-ai/images/QupidAI-logo.svg" alt="QupidAI" className="h-[20px] w-auto" />
      </div>

      {/* ── PC: Navigation ── */}
      {!mobile && (
        <nav className="relative z-[1] flex items-center gap-[2px]">
          {NAV_ITEMS.map((label) => {
            const isPinned = label === activeNav;
            const isOpen = label === hoveredMenu;
            const highlighted = isPinned || isOpen;
            return (
              <button
                key={label}
                type="button"
                className="flex items-center gap-[4px] rounded-full px-[10px] py-[4px] text-[14px] leading-[20px] transition-all"
                style={{
                  background: highlighted ? 'var(--wh10)' : 'transparent',
                  color: highlighted ? 'var(--wh100)' : 'var(--wh60)',
                  fontWeight: highlighted ? 600 : 400,
                }}
                onMouseEnter={() => openMenu(label)}
                onMouseLeave={scheduleClose}
              >
                {label}
                <ChevronDown
                  size={14}
                  className="opacity-60 transition-transform duration-200"
                  style={{ transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
                />
              </button>
            );
          })}
        </nav>
      )}

      {/* ── Right actions ── */}
      <div className="relative z-[1] flex items-center gap-[8px] shrink-0">
        <button
          type="button"
          onClick={() => { setChatOpen((v) => !v); setProfileOpen(false); setNotifOpen(false); }}
          className="size-[32px] flex items-center justify-center rounded-full transition-colors hover:bg-white/[0.08]"
          style={{ color: chatOpen ? 'var(--wh100)' : 'var(--wh60)' }}
          aria-label="검색"
        >
          <Search size={18} />
        </button>
        {!mobile && (
          <div className="relative">
            <button
              type="button"
              onClick={() => { setNotifOpen((v) => !v); setProfileOpen(false); }}
              className="size-[32px] flex items-center justify-center rounded-full transition-colors hover:bg-white/[0.08]"
              style={{ color: notifOpen ? 'var(--wh100)' : 'var(--wh60)' }}
              aria-label="알림"
            >
              <Bell size={18} />
            </button>

            {/* PC: 알림 드롭다운 */}
            {notifOpen && (
              <>
                <div className="fixed inset-0 z-[55]" onClick={() => setNotifOpen(false)} aria-hidden />
                <div
                  className="absolute right-0 top-[calc(100%+10px)] z-[60] w-[360px] rounded-[20px] animate-[fadeIn_0.15s_ease-out]"
                  style={{
                    background: 'var(--bg700)',
                    border: '1px solid var(--wh10)',
                    boxShadow: '0 12px 40px rgba(0,0,0,0.45)',
                  }}
                >
                  <NotificationPanel />
                </div>
              </>
            )}
          </div>
        )}
        {!mobile && (
          isLoggedIn ? (
            <div className="relative">
              <button
                type="button"
                onClick={() => { setProfileOpen((v) => !v); setNotifOpen(false); }}
                className="flex items-center gap-[6px] rounded-full px-[10px] py-[5px] text-[14px] font-medium leading-[20px] transition-colors hover:bg-white/[0.15]"
                style={{ background: 'var(--wh10)', color: 'var(--wh100)' }}
              >
                <ProfileAvatar src="/qupid-ai/avatar/avatar01.svg" fallback={userName.slice(0, 1)} px={22} />
                <span>{userName}</span>
                <ChevronDown
                  size={13}
                  className="opacity-60 transition-transform duration-200"
                  style={{ transform: profileOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
                />
              </button>

              {/* PC: 프로필 드롭다운 */}
              {profileOpen && (
                <>
                  <div className="fixed inset-0 z-[55]" onClick={() => setProfileOpen(false)} aria-hidden />
                  <div
                    className="absolute right-0 top-[calc(100%+10px)] z-[60] w-[300px] rounded-[20px] overflow-hidden animate-[fadeIn_0.15s_ease-out]"
                    style={{
                      background: 'var(--bg700)',
                      border: '1px solid var(--wh10)',
                      boxShadow: '0 12px 40px rgba(0,0,0,0.45)',
                    }}
                  >
                    <ProfilePanelContent
                      selectedProfile={selectedProfile}
                      setSelectedProfile={setSelectedProfile}
                      onLogout={handleLogout}
                    />
                  </div>
                </>
              )}
            </div>
          ) : (
            <LoginButton onClick={openPcLogin} />
          )
        )}
        {mobile && (
          <button
            type="button"
            onClick={() => setNotifOpen((v) => !v)}
            className="size-[32px] flex items-center justify-center rounded-full transition-colors hover:bg-white/[0.08]"
            style={{ color: notifOpen ? 'var(--wh100)' : 'var(--wh80)' }}
            aria-label="알림"
          >
            <Bell size={20} />
          </button>
        )}
        {mobile && (
          <button
            type="button"
            onClick={() => { setMobileView(mobileView === 'closed' ? 'main' : 'closed'); setNotifOpen(false); }}
            className="size-[32px] flex items-center justify-center rounded-full transition-colors hover:bg-white/[0.08]"
            style={{ color: 'var(--wh80)' }}
            aria-label="메뉴"
          >
            {mobileView !== 'closed' ? <X size={20} /> : <Menu size={20} />}
          </button>
        )}
      </div>

      {/* ── Mobile: 알림 패널 (GNB 하단) ── */}
      {mobile && notifOpen && (
        <>
          <div className="fixed inset-x-0 bottom-0 top-[48px] z-[140]" onClick={() => setNotifOpen(false)} aria-hidden />
          <div
            className="fixed inset-x-0 bottom-0 top-[48px] z-[150] flex flex-col overflow-hidden animate-[fadeIn_0.15s_ease-out]"
            style={{ background: 'var(--bg)', borderTop: '1px solid var(--wh10)', boxShadow: '0 12px 40px rgba(0,0,0,0.45)' }}
          >
            <NotificationPanel mobile />
          </div>
        </>
      )}

      {/* ── AI 상담 챗봇 ── */}
      {!mobile && chatOpen && (
        <>
          <div className="fixed inset-0 z-[88]" onClick={() => setChatOpen(false)} aria-hidden />
          <div
            className="fixed top-[48px] right-0 bottom-0 z-[90] w-[400px] animate-[fadeIn_0.15s_ease-out]"
            style={{ borderLeft: '1px solid var(--wh10)', boxShadow: '-12px 0 40px rgba(0,0,0,0.4)' }}
          >
            <ChatbotPanel onClose={() => setChatOpen(false)} />
          </div>
        </>
      )}
      {mobile && chatOpen && (
        <div
          className="fixed inset-x-0 bottom-0 top-[48px] z-[150] overflow-hidden animate-[fadeIn_0.15s_ease-out]"
          style={{ borderTop: '1px solid var(--wh10)', boxShadow: '0 12px 40px rgba(0,0,0,0.45)' }}
        >
          <ChatbotPanel mobile onClose={() => setChatOpen(false)} />
        </div>
      )}

      {/* ── Mobile: Full-screen overlay ── */}
      {mobile && mobileView !== 'closed' && (
        <div className="fixed inset-0 z-[200] flex flex-col" style={{ background: 'var(--bg)' }}>

          {/* Top bar: back (sub only) + X */}
          <div className="flex h-[52px] shrink-0 items-center justify-between px-[8px]">
            <button
              type="button"
              onClick={() => { if (mobileView === 'sub') setMobileView('main'); }}
              className="size-[40px] flex items-center justify-center rounded-full transition-all active:bg-white/[0.08]"
              style={{
                color: 'var(--wh80)',
                opacity: mobileView === 'sub' ? 1 : 0,
                pointerEvents: mobileView === 'sub' ? 'auto' : 'none',
              }}
              aria-label="뒤로"
            >
              <ChevronLeft size={24} />
            </button>
            <button
              type="button"
              onClick={() => { setMobileView('closed'); setMobileSelectedNav(null); setProfileOpen(false); }}
              className="size-[40px] flex items-center justify-center rounded-full transition-colors active:bg-white/[0.08]"
              style={{ color: 'var(--wh80)' }}
              aria-label="닫기"
            >
              <X size={22} />
            </button>
          </div>

          {/* Body — 대메뉴↔소메뉴 가로 슬라이드 트랙 (Apple 모바일 방식) */}
          <div className="relative flex-1 overflow-hidden">
            <div
              className="flex h-full transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{ width: '200%', transform: mobileView === 'sub' ? 'translateX(-50%)' : 'translateX(0)' }}
            >
              {/* Panel 1: 대메뉴 */}
              <div className="scrollbar-custom h-full w-1/2 overflow-y-auto px-[20px]">
                <div className="pt-[8px] pb-[16px]">
                  {NAV_ITEMS.map((label) => {
                    const isActive = label === activeNav;
                    return (
                      <button
                        key={label}
                        type="button"
                        onClick={() => { setMobileSelectedNav(label); setMobileView('sub'); setProfileOpen(false); }}
                        className="flex w-full items-center justify-between py-[13px] text-left"
                      >
                        <span
                          className="text-[28px] font-bold leading-tight"
                          style={{ color: isActive ? 'var(--primary)' : 'var(--wh100)' }}
                        >
                          {label}
                        </span>
                        <ChevronRight size={22} style={{ color: 'var(--wh40)' }} />
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Panel 2: 소메뉴 */}
              <div className="scrollbar-custom h-full w-1/2 overflow-y-auto px-[20px]">
                {mobileSelectedNav && (
                  <div className="pt-[4px] pb-[16px]">
                    <p className="mb-[18px] text-[26px] font-bold leading-tight" style={{ color: 'var(--wh100)' }}>
                      {mobileSelectedNav}
                    </p>
                    {MEGA_MENUS[mobileSelectedNav].groups.map((group, gi) => (
                      <div key={gi} className="mb-[20px]">
                        {group.header && (
                          <p className="mb-[10px] flex items-center gap-[6px] text-[11px] font-medium" style={{ color: 'var(--wh40)' }}>
                            {group.pill && (
                              <span
                                className="rounded-full border px-[6px] py-[1px] text-[10px] font-medium leading-none"
                                style={{ borderColor: 'var(--wh20)', color: 'var(--wh60)' }}
                              >
                                {group.pill}
                              </span>
                            )}
                            {group.header}
                          </p>
                        )}
                        <div className="flex flex-col">
                          {group.items.map((item, ii) => (
                            <button
                              key={ii}
                              type="button"
                              className="flex items-center gap-[8px] py-[9px] text-left"
                            >
                              <span
                                className="text-[18px] font-medium"
                                style={{ color: item.highlight ? 'var(--primary)' : 'var(--wh100)' }}
                              >
                                {item.label}
                              </span>
                              {item.badge && <ItemBadge type={item.badge} />}
                            </button>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Bottom: login button OR user chip */}
          <div className="shrink-0 px-[16px] pb-[40px] pt-[10px]">
            {isLoggedIn ? (
              /* ── 로그인 후: user chip + profile popover ── */
              <div className="relative">

                {/* Profile popover — slides up from chip */}
                {profileOpen && (
                  <div
                    className="absolute bottom-full mb-[8px] left-0 right-0 rounded-[20px] overflow-hidden"
                    style={{ background: 'var(--bg700)', border: '1px solid var(--wh10)' }}
                  >
                    <ProfilePanelContent
                      selectedProfile={selectedProfile}
                      setSelectedProfile={setSelectedProfile}
                      onLogout={handleLogout}
                    />
                  </div>
                )}

                {/* User chip */}
                <button
                  type="button"
                  onClick={() => setProfileOpen((v) => !v)}
                  className="flex w-full items-center gap-[10px] rounded-[16px] px-[12px] py-[10px] transition-colors"
                  style={{ background: 'var(--wh08, rgba(255,255,255,0.08))' }}
                >
                  <ProfileAvatar src="/qupid-ai/avatar/avatar01.svg" fallback={userName.slice(0, 1)} px={36} />
                  <div className="min-w-0 flex-1 text-left">
                    <p className="text-[14px] font-semibold leading-tight" style={{ color: 'var(--wh100)' }}>{userName}</p>
                    <p className="text-[11px] leading-tight" style={{ color: 'var(--wh50)' }}>개인회원</p>
                  </div>
                  <div className="flex items-center gap-[4px] shrink-0">
                    <CoinIcon size={15} />
                    <span className="text-[13px] font-semibold" style={{ color: 'var(--wh80)' }}>23,000P</span>
                  </div>
                  <ChevronUp
                    size={16}
                    className="shrink-0 transition-transform duration-200"
                    style={{ color: 'var(--wh50)', transform: profileOpen ? 'rotate(0deg)' : 'rotate(180deg)' }}
                  />
                </button>
              </div>
            ) : (
              /* 비로그인: 로그인 하기 → 전체 화면 LoginPage */
              <button
                type="button"
                onClick={openMobileLogin}
                className="w-full rounded-[14px] py-[15px] text-[16px] font-bold transition-colors active:bg-gray-100"
                style={{ background: 'white', color: '#111111' }}
              >
                로그인 하기
              </button>
            )}
          </div>
        </div>
      )}

      {/* ── PC: 로그인 모달 ── */}
      {!mobile && loginModalOpen && (
        <LoginModal
          open
          onClose={() => setLoginModalOpen(false)}
          onLoginSuccess={handleLoginSuccess}
        />
      )}

      {/* ── Mobile: 로그인 전체 화면 ── */}
      {mobile && mobileLoginOpen && (
        <div className="fixed inset-0 z-[250]">
          <LoginPage
            onBack={() => setMobileLoginOpen(false)}
            onLoginSuccess={handleLoginSuccess}
          />
        </div>
      )}

      {/* ── PC: Mega menu dropdown ── */}
      {!mobile && menuData && (
        <div
          className={`absolute left-0 right-0 top-[48px] z-40 border-b ${px} py-[28px]`}
          style={{
            background: 'var(--bg900)',
            borderColor: 'var(--wh10)',
          }}
          onMouseEnter={clearClose}
          onMouseLeave={scheduleClose}
        >
          <div className="flex items-start">
            {/* Left: 대메뉴 title + vertical separator */}
            <div className="flex items-start gap-[24px] shrink-0 pr-[32px]">
              <span className="text-[24px] font-bold leading-tight" style={{ color: 'var(--wh100)' }}>
                {menuData.title}
              </span>
              <div className="w-px self-stretch mt-[3px]" style={{ background: 'var(--wh10)' }} />
            </div>

            {/* Center: 소메뉴 그룹 (가로 나열) */}
            <div
              className="flex flex-1 gap-[40px] pl-[8px]"
              onMouseLeave={() => { setHoveredThumb(null); setHoveredItemKey(null); }}
            >
              {menuData.groups.map((group, gi) => (
                <div key={gi} className="flex flex-col">
                  {group.header && (
                    <span
                      className="mb-[12px] flex items-center gap-[6px] text-[12px] font-medium"
                      style={{ color: 'var(--bg200)' }}
                    >
                      {group.pill && (
                        <span
                          className="rounded-full border px-[6px] py-[1px] text-[10px] font-medium leading-none"
                          style={{ borderColor: 'var(--wh20)', color: 'var(--wh60)' }}
                        >
                          {group.pill}
                        </span>
                      )}
                      {group.header}
                    </span>
                  )}
                  <div className="flex flex-col gap-[8px]">
                    {group.items.map((item, ii) => {
                      const key = `${gi}-${ii}`;
                      const isItemHovered = hoveredItemKey === key;
                      const accent = item.highlight || isItemHovered;
                      return (
                        <button
                          key={ii}
                          type="button"
                          className="flex items-center gap-[6px] text-[14px] text-left transition-colors duration-150"
                          style={{
                            color: accent ? 'var(--primary)' : 'var(--wh80)',
                            fontWeight: accent ? 600 : 400,
                          }}
                          onMouseEnter={() => {
                            setHoveredItemKey(key);
                            if (item.thumb) setHoveredThumb(item.thumb);
                          }}
                        >
                          {item.label}
                          {item.badge && <ItemBadge type={item.badge} />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            {/* Right: single thumbnail — 호버 항목에 따라 교체 */}
            {activeThumb && (
              <div className="shrink-0 w-[176px] ml-[40px]">
                <div
                  className="relative w-full h-[116px] rounded-[10px] overflow-hidden mb-[10px] transition-[background] duration-200"
                  style={{ background: activeThumb.gradient }}
                >
                  {activeThumb.badge && <ThumbBadge type={activeThumb.badge} />}
                </div>
                <p className="text-[14px] font-semibold leading-snug mb-[4px]" style={{ color: 'var(--wh100)' }}>
                  {activeThumb.title}
                </p>
                <p className="text-[12px] leading-relaxed" style={{ color: 'var(--bg200)' }}>
                  {activeThumb.description}
                </p>
              </div>
            )}

            {/* Right: multiple thumbnails (퍼플 라운지) */}
            {!activeThumb && menuData.multi && (
              <div className="flex gap-[12px] ml-[40px] shrink-0">
                {menuData.multi.map((card, ci) => (
                  <div key={ci} className="w-[156px]">
                    <div
                      className="relative w-full h-[104px] rounded-[10px] overflow-hidden mb-[8px]"
                      style={{ background: card.gradient }}
                    >
                      {card.badge && <ThumbBadge type={card.badge} />}
                    </div>
                    <p className="text-[13px] font-semibold leading-snug mb-[3px] line-clamp-2" style={{ color: 'var(--wh100)' }}>
                      {card.title}
                    </p>
                    <p className="text-[11px] leading-relaxed line-clamp-2" style={{ color: 'var(--bg200)' }}>
                      {card.description}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
