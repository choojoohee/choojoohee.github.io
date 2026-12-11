'use client';

import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { type ReactNode, Suspense, useEffect, useRef, useState } from 'react';
import { Menu, Monitor, Search, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { GnbPreviewOverlay } from './GnbPreviewOverlay';
import { FooterPreviewOverlay } from './FooterPreviewOverlay';
import { LoginPreviewOverlay } from './LoginPreviewOverlay';
import { CTA_CATALOG, isCtaGuide } from './ctaCatalog';
import { CTA_THUMBS } from './CtaThumbs';
import { MODAL_CATALOG } from './modalCatalog';
import { MODAL_THUMBS } from './ModalThumbs';

// ─── Nav data ─────────────────────────────────────────────────────────────────
interface NavItem {
  label: string;
  guide: string;
  thumbKey: string;
  soon?: boolean;
  href?: string;
  preview?: boolean;
}

const RESOURCE_NAV: NavItem[] = [
  { label: '로고',        guide: 'logo',        thumbKey: 'logo' },
  { label: '컬러 가이드', guide: 'color-guide', thumbKey: 'colorguide' },
  { label: '폰트',        guide: 'font',        thumbKey: 'font' },
  { label: 'Design.md',   guide: 'design-md',   thumbKey: 'designmd' },
];

const DRAFT_NAV: NavItem[] = [
  { label: 'v.01', guide: 'design-draft-v01', thumbKey: 'draft' },
];

const NAV: NavItem[] = [
  { label: 'Avatar',          guide: 'avatar',           thumbKey: 'avatar'    },
  { label: 'Badge',           guide: 'badge',            thumbKey: 'badge'     },
  { label: 'Button',          guide: 'button',           thumbKey: 'button'    },
  { label: 'Checkbox',        guide: 'checkbox',         thumbKey: 'checkbox'  },
  { label: 'CTA',             guide: 'cta',              thumbKey: 'cta-hub'   },
  { label: 'Dropdown',        guide: 'dropdown',         thumbKey: 'dropdown'  },
  { label: 'Footer',          guide: 'footer',           thumbKey: 'footer',   preview: true },
  { label: 'GNB',             guide: 'gnb',              thumbKey: 'gnb',      preview: true },
  { label: 'Input',           guide: 'input',            thumbKey: 'input'     },
  { label: 'Login',           guide: 'login',            thumbKey: 'login',    preview: true },
  { label: 'Modal',           guide: 'modal',            thumbKey: 'modal'     },
  { label: 'Sign-up Flow',    guide: 'sign-up-flow',     thumbKey: 'signup',   href: '/sign-up' },
  { label: 'Stepper',         guide: 'stepper',          thumbKey: 'stepper'   },
  { label: 'Table',           guide: 'table',            thumbKey: 'table'     },
  { label: 'Terms Agreement', guide: 'terms-agreement',  thumbKey: 'terms'     },
].sort((a, b) => a.label.localeCompare(b.label));

// ─── 전체 검색 인덱스 ─────────────────────────────────────────────────────────────
// 리소스센터 · 컴포넌트 · 디자인 시안 + CTA/Modal 하위 카탈로그까지 한 번에 검색합니다.
interface SearchEntry {
  label: string;
  group: string;
  href: string;
  description?: string;
}

const SEARCH_INDEX: SearchEntry[] = [
  ...RESOURCE_NAV.map((i) => ({ label: i.label, group: '리소스센터', href: `/design?guide=${i.guide}` })),
  ...DRAFT_NAV.map((i) => ({ label: i.label, group: '디자인 시안', href: `/design?guide=${i.guide}` })),
  ...NAV.map((i) => ({ label: i.label, group: '컴포넌트', href: i.href ?? `/design?guide=${i.guide}` })),
  ...CTA_CATALOG.map((c) => ({
    label: c.label,
    group: 'CTA',
    href: `/design?guide=${c.guide}${c.hash}`,
    description: c.description,
  })),
  ...MODAL_CATALOG.map((m) => ({
    label: `Modal · ${m.label}`,
    group: 'Modal',
    href: `/design?guide=modal${m.hash}`,
    description: m.description,
  })),
];

function searchAll(query: string): SearchEntry[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return SEARCH_INDEX.filter(
    (e) => e.label.toLowerCase().includes(q) || e.description?.toLowerCase().includes(q),
  ).slice(0, 20);
}

// ─── Thumbnail illustrations ──────────────────────────────────────────────────
// Each renders inside a 200×130 container, dark theme

function GnbThumb() {
  return (
    <div className="flex h-full w-full flex-col" style={{ background: 'var(--bg)' }}>
      <div className="flex h-[30px] shrink-0 items-center justify-between border-b px-[10px]" style={{ borderColor: 'var(--wh10)' }}>
        <div className="h-[8px] w-[44px] rounded-full" style={{ background: 'var(--primary)' }} />
        <div className="flex gap-[5px]">
          {[28,22,24,22].map((w,i) => <div key={i} className="h-[6px] rounded-full" style={{ width: w, background: i===1 ? 'var(--primary)' : 'var(--wh20)' }} />)}
        </div>
        <div className="size-[16px] rounded-full" style={{ background: 'var(--primary20)' }} />
      </div>
      <div className="flex flex-1 flex-col gap-[6px] p-[10px]">
        <div className="h-[24px] w-full rounded-[5px]" style={{ background: 'var(--bg600)' }} />
        <div className="grid grid-cols-3 gap-[6px]">
          {[1,2,3].map(i => <div key={i} className="h-[32px] rounded-[5px]" style={{ background: 'var(--bg700)' }} />)}
        </div>
      </div>
    </div>
  );
}

function FooterThumb() {
  return (
    <div className="flex h-full w-full flex-col justify-end" style={{ background: 'var(--bg)' }}>
      <div className="flex flex-col gap-[6px] p-[10px]" style={{ background: 'var(--bg1000,#16151c)', borderTop: '1px solid var(--wh10)' }}>
        <div className="flex items-center justify-between">
          <div className="h-[7px] w-[56px] rounded-full" style={{ background: 'var(--wh30)' }} />
          <div className="flex gap-[5px]">
            {['#FEE500','linear-gradient(135deg,#f09433,#dc2743)','#03C75A'].map((bg,i) => (
              <div key={i} className="size-[13px] rounded-full" style={{ background: bg }} />
            ))}
          </div>
        </div>
        <div className="h-px w-full" style={{ background: 'var(--wh10)' }} />
        <div className="flex justify-between">
          <div className="flex flex-col gap-[3px]">
            {[50,70,45].map((w,i) => <div key={i} className="h-[5px] rounded-full" style={{ width: w, background: 'var(--wh20)' }} />)}
          </div>
          <div className="flex flex-col items-end gap-[3px]">
            {[60,40].map((w,i) => <div key={i} className="h-[5px] rounded-full" style={{ width: w, background: 'var(--wh20)' }} />)}
          </div>
        </div>
      </div>
    </div>
  );
}

function AvatarThumb() {
  const data = [
    { s: 28, bg: '#7c5cfc', txt: 'K', fs: 11 },
    { s: 36, bg: '#ec4899', txt: 'A', fs: 13 },
    { s: 48, bg: '#f59e0b', txt: 'J', fs: 18 },
    { s: 36, bg: '#22c55e', txt: 'S', fs: 13 },
  ];
  return (
    <div className="flex h-full w-full items-center justify-center gap-[10px]" style={{ background: 'var(--bg)' }}>
      {data.map(({ s, bg, txt, fs }) => (
        <div key={txt} className="flex items-center justify-center rounded-full font-bold text-white"
          style={{ width: s, height: s, background: bg, fontSize: fs, flexShrink: 0 }}>
          {txt}
        </div>
      ))}
    </div>
  );
}

function BadgeThumb() {
  const icons = [
    <svg key="bell" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ color: 'var(--wh70)' }}><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>,
    <svg key="chat" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ color: 'var(--wh70)' }}><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>,
    <svg key="user" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ color: 'var(--wh70)' }}><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>,
  ];
  const badges = [
    { txt: '3', bg: '#FF3B30' },
    { txt: '68', bg: '#22C55E' },
    { txt: '·', bg: 'rgba(255,255,255,0.9)', color: '#111' },
  ];
  return (
    <div className="flex h-full w-full items-center justify-center gap-[18px]" style={{ background: 'var(--bg)' }}>
      {icons.map((icon, i) => (
        <div key={i} className="relative">
          <div className="flex size-[38px] items-center justify-center rounded-full" style={{ background: 'var(--wh10)' }}>{icon}</div>
          <div className="absolute flex items-center justify-center rounded-full font-bold"
            style={{ top: -3, right: -3, minWidth: 16, height: 16, padding: '0 3px', fontSize: 9, background: badges[i].bg, color: badges[i].color ?? 'white' }}>
            {badges[i].txt}
          </div>
        </div>
      ))}
    </div>
  );
}

function ButtonThumb() {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-[10px]" style={{ background: 'var(--bg)' }}>
      <div className="flex gap-[6px]">
        {[
          { label: 'Primary', bg: 'var(--primary)', color: 'white', border: 'none' },
          { label: 'Outline', bg: 'transparent', color: 'var(--primary)', border: '1.5px solid var(--primary)' },
          { label: 'Ghost', bg: 'var(--wh10)', color: 'var(--wh80)', border: 'none' },
        ].map(b => (
          <div key={b.label} className="flex items-center justify-center rounded-[6px] text-[9px] font-semibold"
            style={{ padding: '5px 9px', background: b.bg, color: b.color, border: b.border }}>
            {b.label}
          </div>
        ))}
      </div>
      <div className="flex items-end gap-[6px]">
        {[['SM', 4, 8, 9], ['MD', 6, 11, 11], ['LG', 8, 14, 13]].map(([s, py, px, fs]) => (
          <div key={s} className="flex items-center justify-center rounded-[6px] font-semibold text-white"
            style={{ padding: `${py}px ${px}px`, fontSize: fs, background: 'var(--primary)' }}>
            {s}
          </div>
        ))}
      </div>
    </div>
  );
}

function CheckboxThumb() {
  return (
    <div className="flex h-full w-full flex-col justify-center gap-[10px] px-[16px]" style={{ background: 'var(--bg)' }}>
      {[
        { checked: true,  label: '체크됨',    indeterminate: false },
        { checked: false, label: '미체크',    indeterminate: false },
        { checked: true,  label: '일부 선택', indeterminate: true  },
        { checked: false, label: '비활성',    indeterminate: false, disabled: true },
      ].map(({ checked, label, indeterminate, disabled }) => (
        <div key={label} className="flex items-center gap-[8px]" style={{ opacity: disabled ? 0.45 : 1 }}>
          <div className="flex size-[16px] shrink-0 items-center justify-center rounded-[3px]"
            style={{ border: `1.5px solid ${checked || indeterminate ? 'var(--primary)' : 'rgba(255,255,255,0.3)'}`, background: checked || indeterminate ? 'var(--primary)' : 'transparent' }}>
            {!indeterminate && checked && <svg width="9" height="9" viewBox="0 0 9 9" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round"><path d="M1.5 4.5l2 2L7.5 2"/></svg>}
            {indeterminate && <div className="h-[2px] w-[8px] rounded-full bg-white" />}
          </div>
          <span className="text-[10px]" style={{ color: 'var(--wh70)' }}>{label}</span>
        </div>
      ))}
    </div>
  );
}

function DropdownThumb() {
  return (
    <div className="flex h-full w-full items-start justify-center px-[16px] pt-[16px]" style={{ background: 'var(--bg)' }}>
      <div className="w-full">
        <div className="flex h-[26px] w-full items-center justify-between rounded-[5px] px-[8px] text-[10px]"
          style={{ background: 'var(--bg800)', border: '1.5px solid var(--primary)', color: 'var(--wh80)' }}>
          <span>옵션 2</span>
          <svg width="9" height="9" viewBox="0 0 9 9" fill="none"><path d="M1.5 3.5l3 3 3-3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
        </div>
        <div className="mt-[3px] overflow-hidden rounded-[5px]" style={{ background: 'var(--bg700)', border: '1px solid var(--wh10)' }}>
          {['옵션 1', '옵션 2', '옵션 3', '옵션 4'].map((opt, i) => (
            <div key={opt} className="px-[8px] py-[5px] text-[10px]"
              style={{ background: i === 1 ? 'var(--primary10)' : 'transparent', color: i === 1 ? 'var(--primary)' : 'var(--wh60)' }}>
              {opt}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function InputThumb() {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-[8px] px-[14px]" style={{ background: 'var(--bg)' }}>
      {[
        { label: '이름', value: '김상은', active: false },
        { label: '이메일', value: 'hello@qupid.ai', active: true },
        { label: '비밀번호', value: '••••••••', active: false },
      ].map(f => (
        <div key={f.label} className="w-full">
          <div className="mb-[2px] text-[8px]" style={{ color: 'var(--wh50)' }}>{f.label}</div>
          <div className="flex h-[22px] w-full items-center rounded-[5px] px-[7px] text-[10px]"
            style={{ background: 'var(--bg800)', border: `1.5px solid ${f.active ? 'var(--primary)' : 'var(--wh10)'}`, color: f.active ? 'var(--wh90)' : 'var(--wh50)' }}>
            {f.value}
          </div>
        </div>
      ))}
    </div>
  );
}

function ModalThumb() {
  return (
    <div className="relative flex h-full w-full items-center justify-center" style={{ background: 'var(--bg)' }}>
      <div className="absolute inset-0" style={{ background: 'rgba(0,0,0,0.55)' }} />
      <div className="relative z-10 w-[140px] rounded-[8px] p-[12px]" style={{ background: 'var(--bg800)', border: '1px solid var(--wh10)' }}>
        <div className="mb-[6px] h-[8px] w-[55%] rounded-full" style={{ background: 'var(--wh80)' }} />
        <div className="mb-[10px] space-y-[3px]">
          {[100, 80].map((w, i) => <div key={i} className="h-[6px] rounded-full" style={{ width: `${w}%`, background: 'var(--wh30)' }} />)}
        </div>
        <div className="flex gap-[5px]">
          <div className="h-[18px] flex-1 rounded-[5px]" style={{ background: 'var(--wh10)' }} />
          <div className="h-[18px] flex-1 rounded-[5px]" style={{ background: 'var(--primary)' }} />
        </div>
      </div>
    </div>
  );
}

function StepperThumb() {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-[12px] px-[16px]" style={{ background: 'var(--bg)' }}>
      <div className="flex w-full items-center">
        {['기본 정보', '학교 정보', '완료'].map((s, i) => (
          <div key={s} className="flex flex-1 items-center">
            <div className="flex flex-col items-center gap-[3px]">
              <div className="flex size-[18px] items-center justify-center rounded-full text-[8px] font-bold"
                style={{ background: i < 2 ? 'var(--primary)' : 'var(--bg600)', color: i < 2 ? 'white' : 'var(--wh40)' }}>
                {i === 0 ? '✓' : i + 1}
              </div>
              <span className="text-[7px]" style={{ color: i < 2 ? 'var(--primary)' : 'var(--wh30)' }}>{s}</span>
            </div>
            {i < 2 && <div className="mx-[3px] h-[2px] flex-1 rounded-full" style={{ background: i < 1 ? 'var(--primary)' : 'var(--bg600)' }} />}
          </div>
        ))}
      </div>
      <div className="w-full rounded-[7px] p-[8px]" style={{ background: 'var(--bg800)' }}>
        <div className="mb-[5px] h-[6px] w-[38%] rounded-full" style={{ background: 'var(--wh20)' }} />
        <div className="h-[20px] rounded-[4px]" style={{ background: 'var(--bg700)', border: '1px solid var(--primary)' }} />
      </div>
    </div>
  );
}

function TableThumb() {
  return (
    <div className="flex h-full w-full flex-col p-[10px]" style={{ background: 'var(--bg)' }}>
      <div className="overflow-hidden rounded-[5px]" style={{ border: '1px solid var(--wh10)' }}>
        <div className="flex border-b" style={{ background: 'var(--bg800)', borderColor: 'var(--wh10)' }}>
          {['이름','점수','등급','상태'].map(h => (
            <div key={h} className="flex-1 px-[5px] py-[4px] text-[8px] font-semibold" style={{ color: 'var(--wh50)' }}>{h}</div>
          ))}
        </div>
        {[
          ['김상은','98','A+','합격','#22c55e'],
          ['이지현','85','B+','대기','#f59e0b'],
          ['박준호','72','C+','불합격','#ef4444'],
        ].map(([n,s,g,st,c], ri) => (
          <div key={ri} className="flex border-b last:border-0" style={{ background: ri%2===0?'var(--bg900)':'var(--bg800)', borderColor: 'var(--wh5, rgba(255,255,255,0.05))' }}>
            {[n,s,g].map((v,ci) => <div key={ci} className="flex-1 px-[5px] py-[4px] text-[8px]" style={{ color: 'var(--wh70)' }}>{v}</div>)}
            <div className="flex-1 px-[5px] py-[4px] text-[8px]" style={{ color: c }}>{st}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function TermsThumb() {
  const items = [
    { label: '전체 동의', checked: true, bold: true },
    { label: '이용약관 (필수)', checked: true, bold: false },
    { label: '개인정보 수집 (필수)', checked: true, bold: false },
    { label: '마케팅 동의 (선택)', checked: false, bold: false },
  ];
  return (
    <div className="flex h-full w-full flex-col justify-center gap-[7px] px-[14px]" style={{ background: 'var(--bg)' }}>
      {items.map(({ label, checked, bold }, i) => (
        <div key={label} className={`flex items-center gap-[7px] ${i === 0 ? 'mb-[2px]' : ''}`}>
          <div className="flex size-[13px] shrink-0 items-center justify-center rounded-[2px]"
            style={{ border: `1.5px solid ${checked ? 'var(--primary)' : 'rgba(255,255,255,0.3)'}`, background: checked ? 'var(--primary)' : 'transparent' }}>
            {checked && <svg width="7" height="7" viewBox="0 0 7 7" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round"><path d="M1 3.5l1.8 1.8L6 1"/></svg>}
          </div>
          <span className="text-[9px]" style={{ color: bold ? 'var(--wh90)' : 'var(--wh60)', fontWeight: bold ? 600 : 400 }}>{label}</span>
        </div>
      ))}
    </div>
  );
}

function SignupThumb() {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-[8px] px-[16px]" style={{ background: 'var(--bg)' }}>
      <div className="flex w-full items-center gap-[3px]">
        {[1,2,3,4].map(s => <div key={s} className="h-[3px] flex-1 rounded-full" style={{ background: s<=2?'var(--primary)':'var(--bg600)' }} />)}
      </div>
      <div className="w-full space-y-[5px]">
        {[['이름',false],['이메일',true]].map(([label, active]) => (
          <div key={label as string}>
            <div className="mb-[2px] text-[8px]" style={{ color: 'var(--wh50)' }}>{label}</div>
            <div className="h-[20px] rounded-[5px]" style={{ background: 'var(--bg800)', border: `1.5px solid ${active?'var(--primary)':'var(--wh10)'}` }} />
          </div>
        ))}
      </div>
      <div className="flex h-[22px] w-full items-center justify-center rounded-[7px] text-[10px] font-semibold text-white"
        style={{ background: 'var(--primary)' }}>
        다음 단계
      </div>
    </div>
  );
}

function LoginThumb() {
  return (
    <div className="flex h-full w-full items-center justify-center" style={{ background: 'var(--bg700)' }}>
      <div className="flex flex-col items-center gap-[7px] overflow-hidden rounded-[8px] px-[14px] py-[10px]"
        style={{ background: 'var(--bg800)', width: 150, border: '1px solid var(--wh10)' }}>
        <div className="h-[8px] w-[40px] rounded-full" style={{ background: 'var(--wh60)' }} />
        <div className="h-[16px] w-full rounded-[4px]" style={{ background: 'var(--bg600)', border: '1px solid var(--wh10)' }} />
        <div className="h-[16px] w-full rounded-[4px]" style={{ background: 'var(--bg600)', border: '1px solid var(--wh10)' }} />
        <div className="flex w-full gap-[6px]">
          {[true, true].map((v, i) => (
            <div key={i} className="flex items-center gap-[3px]">
              <div className="size-[8px] rounded-[2px]" style={{ background: 'var(--primary)' }} />
              <div className="h-[5px] w-[20px] rounded-full" style={{ background: 'var(--wh30)' }} />
            </div>
          ))}
        </div>
        <div className="h-[18px] w-full rounded-full" style={{ background: 'var(--primary)' }} />
        <div className="flex gap-[6px]">
          {['#FEE500', '#03C75A', 'white'].map(bg => (
            <div key={bg} className="size-[16px] rounded-full" style={{ background: bg }} />
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Thumb map ─────────────────────────────────────────────────────────────────
const THUMBS: Record<string, ReactNode> = {
  gnb:          <GnbThumb />,
  footer:       <FooterThumb />,
  avatar:       <AvatarThumb />,
  badge:        <BadgeThumb />,
  button:       <ButtonThumb />,
  checkbox:     <CheckboxThumb />,
  dropdown:     <DropdownThumb />,
  input:        <InputThumb />,
  login:        <LoginThumb />,
  modal:        <ModalThumb />,
  signup:       <SignupThumb />,
  stepper:      <StepperThumb />,
  table:        <TableThumb />,
  terms:        <TermsThumb />,
  ...CTA_THUMBS,
  ...MODAL_THUMBS,
};

// ─── Layout ───────────────────────────────────────────────────────────────────
function GuideLayoutInner({ children }: { children: ReactNode }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const currentGuide = searchParams.get('guide') ?? 'button';
  const [previewOpen, setPreviewOpen] = useState(false);
  const [footerPreviewOpen, setFooterPreviewOpen] = useState(false);
  const [loginPreviewOpen, setLoginPreviewOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [globalQuery, setGlobalQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const searchBoxRef = useRef<HTMLDivElement>(null);
  const [hoverThumb, setHoverThumb] = useState<{ key: string; top: number } | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    if (!searchOpen) return;
    const onClick = (e: MouseEvent) => {
      if (searchBoxRef.current && !searchBoxRef.current.contains(e.target as Node)) setSearchOpen(false);
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, [searchOpen]);

  const globalResults = searchAll(globalQuery);

  const goToResult = (href: string) => {
    router.push(href);
    setGlobalQuery('');
    setSearchOpen(false);
    setSidebarOpen(false);
  };

  const q = search.trim().toLowerCase();
  const filteredNav = NAV.filter((i) => {
    if (!q) return true;
    if (i.label.toLowerCase().includes(q)) return true;
    if (i.guide === 'cta') {
      return CTA_CATALOG.some((c) => c.label.toLowerCase().includes(q));
    }
    if (i.guide === 'modal') {
      return MODAL_CATALOG.some((c) => c.label.toLowerCase().includes(q));
    }
    return false;
  });

  const navActive = (item: NavItem) =>
    item.guide === 'cta' ? isCtaGuide(currentGuide) : currentGuide === item.guide;

  const filteredResourceNav = RESOURCE_NAV.filter((i) => !q || i.label.toLowerCase().includes(q));

  const activeTopTab: 'guide' | 'component' | 'draft' = RESOURCE_NAV.some((i) => i.guide === currentGuide)
    ? 'guide'
    : DRAFT_NAV.some((i) => i.guide === currentGuide)
      ? 'draft'
      : 'component';
  const isDraftView = activeTopTab === 'draft';

  const TOP_TABS: { key: 'guide' | 'component' | 'draft'; label: string; onClick: () => void }[] = [
    { key: 'guide', label: '가이드', onClick: () => router.push('/design?guide=logo') },
    { key: 'component', label: '컴포넌트', onClick: () => router.push('/design?guide=button') },
    { key: 'draft', label: '디자인 시안', onClick: () => router.push('/design?guide=design-draft-v01') },
  ];

  const onEnter = (e: React.MouseEvent, key: string) => {
    const r = e.currentTarget.getBoundingClientRect();
    setHoverThumb({ key, top: r.top + r.height / 2 });
  };
  const onLeave = () => setHoverThumb(null);

  return (
    <div className="fixed inset-0 z-[100] flex h-dvh min-h-0 w-full flex-col" style={{ background: 'var(--bg)' }}>
      {/* ── Top GNB ── */}
      <div className="flex h-14 shrink-0 items-center justify-between gap-4 border-b px-4 lg:px-6" style={{ borderColor: 'var(--wh10)', background: 'var(--bg1000)' }}>
        <div className="flex items-center gap-[30px]">
          <div className="flex items-center gap-3">
            {!isDraftView && (
              <button type="button" onClick={() => setSidebarOpen(true)} aria-label="메뉴 열기"
                className="flex size-9 items-center justify-center rounded-lg transition-colors hover:bg-white/10 lg:hidden" style={{ color: 'var(--wh80)' }}>
                <Menu size={20} />
              </button>
            )}
            <img src="/qupid-ai/images/QupidAI-logo.svg" alt="QupidAI로고" className="h-6 w-auto" />
          </div>

          <nav className="hidden items-center gap-1 lg:flex">
            {TOP_TABS.map((t) => (
              <button key={t.key} type="button" onClick={t.onClick}
                className="rounded-full px-4 py-1.5 text-[13px] font-medium transition-colors"
                style={activeTopTab === t.key ? { background: 'var(--wh10)', color: 'var(--wh100)' } : { color: 'var(--bg100)' }}>
                {t.label}
              </button>
            ))}
          </nav>
        </div>

        <div ref={searchBoxRef} className="relative hidden w-[220px] lg:block">
          <label className="flex w-full items-center gap-[7px] rounded-[8px] px-[10px] py-[7px]"
            style={{ background: 'var(--wh10)' }}>
            <Search size={12} className='text-white flex-shrink-0' />
            <input
              type="text"
              placeholder="검색"
              value={globalQuery}
              onChange={e => { setGlobalQuery(e.target.value); setSearchOpen(true); }}
              onFocus={() => setSearchOpen(true)}
              className="min-w-0 flex-1 bg-transparent text-[12px] outline-none placeholder:text-white/60" style={{ color: 'var(--wh80)' }}
            />
            {globalQuery && <button type="button" onClick={() => setGlobalQuery('')} className="text-[10px]" style={{ color: 'var(--wh30)' }}>✕</button>}
          </label>

          {searchOpen && globalQuery.trim() && (
            <div className="absolute right-0 top-[calc(100%+6px)] z-20 max-h-[360px] w-[340px] overflow-y-auto rounded-lg py-1.5 shadow-2xl"
              style={{ background: 'var(--bg700)', border: '1px solid var(--wh10)' }}>
              {globalResults.length === 0 ? (
                <p className="px-3 py-3 text-[12px]" style={{ color: 'var(--bg300)' }}>검색 결과가 없습니다.</p>
              ) : (
                globalResults.map((r) => (
                  <button
                    key={`${r.group}-${r.label}`}
                    type="button"
                    onClick={() => goToResult(r.href)}
                    className="flex w-full flex-col items-start gap-0.5 px-3 py-2 text-left transition-colors hover:bg-white/10"
                  >
                    <span className="flex items-center gap-2">
                      <span className="text-[13px] font-medium" style={{ color: 'var(--wh90)' }}>{r.label}</span>
                      <span className="rounded px-1.5 py-[1px] text-[10px] font-medium" style={{ background: 'var(--bg600)', color: 'var(--bg300)' }}>{r.group}</span>
                    </span>
                    {r.description && (
                      <span className="line-clamp-1 text-[11px]" style={{ color: 'var(--bg300)' }}>{r.description}</span>
                    )}
                  </button>
                ))
              )}
            </div>
          )}
        </div>
      </div>

      <div className="flex min-h-0 flex-1 flex-row">
        {/* ── Sidebar backdrop (mobile only) ── */}
        {!isDraftView && sidebarOpen && (
          <div className="fixed inset-0 z-[109] bg-black/60 lg:hidden" onClick={() => setSidebarOpen(false)} aria-hidden />
        )}

        {/* ── Sidebar — 디자인 시안 화면에서는 숨김 ── */}
        {!isDraftView && (
        <aside
          className={cn(
            'fixed inset-y-0 left-0 z-[110] flex h-full w-64 shrink-0 flex-col border-r transition-transform duration-200 ease-out',
            'lg:sticky lg:top-14 lg:z-auto lg:h-[calc(100dvh-56px)] lg:w-56 lg:translate-x-0 lg:transition-none',
            sidebarOpen ? 'translate-x-0' : '-translate-x-full',
          )}
          style={{ background: 'var(--bg1000)', borderColor: 'var(--wh10)' }}
        >
          <div className="flex items-center justify-between px-4 pt-4 lg:hidden">
            <label className="flex flex-1 items-center gap-[7px] rounded-[8px] px-[10px] py-[7px]"
              style={{ background: 'var(--bg800)', border: '1px solid var(--wh10)' }}>
              <Search size={12} style={{ color: 'var(--wh40)', flexShrink: 0 }} />
              <input type="text" placeholder="검색..." value={search} onChange={e => setSearch(e.target.value)}
                className="min-w-0 flex-1 bg-transparent text-[12px] outline-none" style={{ color: 'var(--wh80)' }} />
            </label>
            <button type="button" onClick={() => setSidebarOpen(false)} aria-label="메뉴 닫기"
              className="ml-2 flex size-8 shrink-0 items-center justify-center rounded-lg transition-colors hover:bg-white/10" style={{ color: 'var(--wh60)' }}>
              <X size={18} />
            </button>
          </div>

          <nav className="scrollbar-custom flex-1 overflow-y-auto px-3 py-5">
            {activeTopTab === 'guide' && (
              <>
                <p className="mb-2 px-2 text-[10px] font-semibold uppercase tracking-widest" style={{ color: 'var(--bg200)' }}>리소스센터</p>
                <ul className="space-y-0.5">
                  {filteredResourceNav.map((item) => (
                    <NavRow
                      key={item.guide}
                      item={item}
                      active={navActive(item)}
                      onNavigate={() => setSidebarOpen(false)}
                      onPreview={() => {}}
                      onEnter={onEnter}
                      onLeave={onLeave}
                    />
                  ))}
                </ul>
              </>
            )}

            {activeTopTab === 'component' && (
              <>
                <p className="mb-2 px-2 text-[10px] font-semibold uppercase tracking-widest" style={{ color: 'var(--bg200)' }}>컴포넌트</p>
                <ul className="space-y-0.5">
                  {filteredNav.map((item) => (
                    <NavRow
                      key={item.guide}
                      item={item}
                      active={navActive(item)}
                      onNavigate={() => setSidebarOpen(false)}
                      onPreview={() => {
                        if (item.guide === 'footer') setFooterPreviewOpen(true);
                        else if (item.guide === 'login') setLoginPreviewOpen(true);
                        else setPreviewOpen(true);
                        setSidebarOpen(false);
                      }}
                      onEnter={onEnter}
                      onLeave={onLeave}
                    />
                  ))}
                </ul>
              </>
            )}
          </nav>
        </aside>
        )}

        {/* ── Main — 디자인 시안 화면은 여백 없이 꽉 채움 ── */}
        <main className={cn('min-w-0 flex-1', isDraftView ? 'flex h-full flex-col overflow-hidden' : 'scrollbar-custom overflow-y-auto')}>
          {isDraftView ? (
            children
          ) : (
            <div className="mx-auto w-full max-w-7xl px-5 py-8 lg:px-10 lg:py-12">{children}</div>
          )}
        </main>
      </div>

      {/* ── Thumbnail popover ── */}
      {hoverThumb && THUMBS[hoverThumb.key] && (
        <div className="pointer-events-none fixed z-[300]"
          style={{ left: 232, top: hoverThumb.top, transform: 'translateY(-50%)' }}>
          {/* Arrow */}
          <div className="absolute left-[-5px] top-1/2 -translate-y-1/2 h-0 w-0"
            style={{ borderTop: '6px solid transparent', borderBottom: '6px solid transparent', borderRight: '6px solid rgba(255,255,255,0.12)' }} />
          <div className="overflow-hidden rounded-[10px] shadow-2xl"
            style={{ width: 200, height: 130, border: '1px solid rgba(255,255,255,0.1)', background: 'var(--bg800)' }}>
            {THUMBS[hoverThumb.key]}
          </div>
        </div>
      )}

      {previewOpen && <GnbPreviewOverlay onClose={() => setPreviewOpen(false)} />}
      {footerPreviewOpen && <FooterPreviewOverlay onClose={() => setFooterPreviewOpen(false)} />}
      {loginPreviewOpen && <LoginPreviewOverlay onClose={() => setLoginPreviewOpen(false)} />}
    </div>
  );
}

// ─── NavRow ───────────────────────────────────────────────────────────────────
function NavRow({ item, active, onNavigate, onPreview, onEnter, onLeave }: {
  item: NavItem;
  active: boolean;
  onNavigate: () => void;
  onPreview: () => void;
  onEnter: (e: React.MouseEvent, key: string) => void;
  onLeave: () => void;
}) {
  const linkHref = item.soon ? '#' : item.href ?? `/design?guide=${item.guide}`;

  return (
    <li className="flex items-center gap-[3px]">
      <Link href={linkHref} onClick={e => { if (item.soon) { e.preventDefault(); return; } onNavigate(); }}
        className="flex flex-1 items-center justify-between rounded-lg px-3 py-2 text-sm transition-all"
        style={{ background: active ? 'var(--primary10)' : 'transparent', color: active ? 'var(--primary)' : item.soon ? 'var(--bg400)' : 'var(--bg100)', cursor: item.soon ? 'default' : 'pointer', fontWeight: active ? 600 : 400 }}
        onMouseEnter={e => onEnter(e, item.thumbKey)} onMouseLeave={onLeave}>
        <span>{item.label}</span>
        {item.soon && <span className="rounded px-1.5 py-0.5 text-[9px] font-medium" style={{ background: 'var(--bg600)', color: 'var(--bg300)' }}>Soon</span>}
      </Link>
      {item.preview && (
        <button type="button" title="실제화면 예시" onClick={onPreview}
          className="flex size-[28px] shrink-0 items-center justify-center rounded-lg transition-colors hover:bg-white/10"
          style={{ color: 'var(--primary)' }}>
          <Monitor size={14} />
        </button>
      )}
    </li>
  );
}

export default function GuideLayout({ children }: { children: ReactNode }) {
  return (
    <Suspense fallback={null}>
      <GuideLayoutInner>{children}</GuideLayoutInner>
    </Suspense>
  );
}
