'use client';

import { useState } from 'react';

// ─── SNS (모노톤 소셜 아이콘) ──────────────────────────────────────────────────
const SOCIAL_ITEMS = [
  {
    label: '인스타그램',
    href: 'https://www.instagram.com/qupid.a.i',
    icon: (
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1.1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    label: '유튜브',
    href: 'https://www.youtube.com',
    icon: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden>
        <path d="M21.6 7.2a2.5 2.5 0 0 0-1.76-1.77C18.2 5 12 5 12 5s-6.2 0-7.84.43A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.76 1.77C5.8 19 12 19 12 19s6.2 0 7.84-.43a2.5 2.5 0 0 0 1.76-1.77A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8zM10 15.2V8.8l5.2 3.2-5.2 3.2z" />
      </svg>
    ),
  },
  {
    label: '블로그',
    href: 'https://blog.naver.com/qupidai',
    icon: (
      <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden>
        <rect x="2" y="2" width="20" height="20" rx="6" fill="currentColor" />
        <text x="12" y="16.5" textAnchor="middle" fontSize="13" fontWeight="800" fontFamily="sans-serif" fill="var(--bg)">b</text>
      </svg>
    ),
  },
  {
    label: '카카오',
    href: 'https://pf.kakao.com/_GqeGn',
    icon: (
      <svg viewBox="0 0 24 24" width="21" height="21" fill="currentColor" aria-hidden>
        <path d="M12 4C6.9 4 3 7.25 3 11.2c0 2.5 1.7 4.7 4.25 5.95l-.9 3.35c-.1.33.28.6.57.4l3.95-2.62c.37.04.75.07 1.13.07 5.1 0 9-3.25 9-7.15S17.1 4 12 4z" />
      </svg>
    ),
  },
] as const;

const LEGAL_LINKS = ['이용약관', '개인정보처리방침', '회사소개'] as const;
const MOBILE_LINKS = ['공지사항', '개인정보처리방침', '이용약관', 'FAQ'] as const;

const COMPANY_LINES = [
  '06733 서울 서초구 남부순환로 2547 ㈜이투스에듀',
  '대표이사 : 정선욱',
  '사업자등록번호 : 722-85-02352',
  '통신판매업신고 : 제 2022-서울서초-1710호',
  '개인정보보호책임자 : 정미상',
  '고객센터 : ai-info@etoos.com',
] as const;

// ─── Props ────────────────────────────────────────────────────────────────────
export interface FooterProps {
  mobile?: boolean;
  className?: string;
}

// ─── Mobile Footer (사업자 정보 아코디언) ──────────────────────────────────────
function MobileFooter({ className = '' }: { className?: string }) {
  const [open, setOpen] = useState(false);

  return (
    <footer
      className={`w-full px-[20px] pt-[24px] pb-[28px] ${className}`}
      style={{ background: 'var(--bg1000, #16151c)', color: 'var(--wh80)' }}
    >
      {/* 사업자 정보 토글 헤더 */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex w-full items-center justify-between"
      >
        <img
          src="/qupid-ai/images/QupidAI-logo.svg"
          alt="QupidAI"
          className="h-auto select-none"
          style={{ width: 108 }}
          draggable={false}
        />
        <span className="flex items-center gap-[6px] text-[14px]" style={{ color: 'var(--wh60)' }}>
          사업자 정보
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            className="transition-transform duration-300"
            style={{ transform: open ? 'rotate(180deg)' : 'rotate(0deg)' }}
            aria-hidden
          >
            <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </button>

      {/* 펼쳐지는 회사 정보 */}
      <div
        className="overflow-hidden transition-all duration-300 ease-out"
        style={{ maxHeight: open ? 320 : 0, opacity: open ? 1 : 0 }}
      >
        <div className="pt-[22px] text-[13px] leading-[2.1]" style={{ color: 'var(--wh50, rgba(255,255,255,0.5))' }}>
          {COMPANY_LINES.map((line) =>
            line.startsWith('통신판매업신고') ? (
              <p key={line}>
                {line}{' '}
                <a className="ml-[6px] cursor-pointer underline underline-offset-2" style={{ color: 'var(--wh70)' }}>정보확인</a>
              </p>
            ) : (
              <p key={line}>{line}</p>
            )
          )}
        </div>
      </div>

      {/* 링크 + copyright */}
      <div className="mt-[24px] pt-[20px]" style={{ borderTop: '1px solid var(--wh10)' }}>
        <div className="flex flex-wrap items-center gap-x-[10px] gap-y-[8px]">
          {MOBILE_LINKS.map((link, i) => (
            <span key={link} className="flex items-center gap-[10px]">
              <a
                href="#"
                className="text-[13px] transition-colors hover:underline"
                style={{
                  color: link === '개인정보처리방침' ? 'var(--wh90)' : 'var(--wh60)',
                  fontWeight: link === '개인정보처리방침' ? 600 : 400,
                }}
              >
                {link}
              </a>
              {i < MOBILE_LINKS.length - 1 && <span style={{ color: 'var(--wh20)' }}>|</span>}
            </span>
          ))}
        </div>
        <p className="mt-[12px] text-[12px]" style={{ color: 'var(--wh30)' }}>
          © 2025 ETOOS. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

// ─── Component ────────────────────────────────────────────────────────────────
export function Footer({ mobile = false, className = '' }: FooterProps) {
  const [hovered, setHovered] = useState(false);
  const active = hovered;

  if (mobile) return <MobileFooter className={className} />;

  const px = 'px-[60px]';

  return (
    <footer
      className={`relative w-full overflow-hidden ${px} ${mobile ? 'pt-[40px] pb-[36px]' : 'pt-[48px] pb-[44px]'} ${className}`}
      style={{ background: 'var(--bg1000, #16151c)', color: 'var(--wh80)' }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* 보라색 글로우 (호버 시) */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 transition-opacity duration-500"
        style={{
          height: '70%',
          opacity: active ? 1 : 0,
          background: 'radial-gradient(75% 120% at 50% 115%, rgba(124,92,252,0.55) 0%, rgba(124,92,252,0.18) 38%, transparent 70%)',
        }}
      />

      {/* 거대한 워드마크 */}
      <div className="relative z-[1] w-full">
        <img
          src="/qupid-ai/images/QupidAI-logo.svg"
          alt="QupidAI"
          className="h-auto w-full select-none"
          draggable={false}
        />
      </div>

      {/* 하단 정보 영역 */}
      <div className={`relative z-[1] flex ${mobile ? 'flex-col gap-[24px]' : 'items-end justify-between gap-[40px]'} ${mobile ? 'mt-[28px]' : 'mt-[24px]'}`}>

        {/* 회사 정보 */}
        <div className="text-[12px] leading-[1.95]" style={{ color: 'var(--wh45, rgba(255,255,255,0.45))' }}>
          <p>06733 서울 서초구 남부순환로 2547 ㈜이투스에듀</p>
          <p>대표이사 : 정선욱 &nbsp;|&nbsp; 사업자등록번호 : 722-85-02352</p>
          <p>
            통신판매업신고 : 제 2022-서울서초-1710호{' '}
            <a className="ml-[4px] cursor-pointer underline underline-offset-2" style={{ color: 'var(--wh60)' }}>정보확인</a>
          </p>
          <p>개인정보보호책임자 : 정미상</p>
          <p className="mt-[6px]" style={{ color: 'var(--wh30)' }}>© 2025 ETOOS. All rights reserved.</p>
        </div>

        {/* 연락처 + 링크/소셜 */}
        <div className={`flex flex-col ${mobile ? 'items-start gap-[16px]' : 'items-end gap-[18px]'}`}>
          {/* 연락처 */}
          <div className={mobile ? 'text-left' : 'text-right'}>
            <p className="text-[18px] font-bold leading-[1.4]" style={{ color: 'var(--wh90)' }}>070-7464-9137</p>
            <p className="text-[18px] font-bold leading-[1.4]" style={{ color: 'var(--wh90)' }}>ai-info@etoos.com</p>
          </div>

          {/* 링크 + 소셜 */}
          <div className={`flex ${mobile ? 'flex-col items-start gap-[14px]' : 'items-center gap-[20px]'}`}>
            <div className="flex items-center gap-[14px]">
              {LEGAL_LINKS.map((link) => (
                <a
                  key={link}
                  href="#"
                  className="text-[12px] transition-colors hover:underline"
                  style={{
                    color: link === '개인정보처리방침' ? 'var(--wh80)' : 'var(--wh50)',
                    fontWeight: link === '개인정보처리방침' ? 600 : 400,
                  }}
                >
                  {link}
                </a>
              ))}
            </div>
            <div className="flex items-center gap-[12px]">
              {SOCIAL_ITEMS.map(({ label, href, icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex items-center justify-center transition-colors"
                  style={{ color: 'var(--wh55, rgba(255,255,255,0.55))' }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--wh100)')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--wh55, rgba(255,255,255,0.55))')}
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 회사소개 바로가기 (호버 시 중앙 하단) */}
      <a
        href="#"
        className={`absolute left-1/2 z-[2] -translate-x-1/2 rounded-full px-[18px] py-[9px] text-[13px] font-semibold transition-all duration-300 ${mobile ? 'hidden' : ''}`}
        style={{
          bottom: 64,
          background: 'var(--wh10)',
          color: 'var(--wh100)',
          border: '1px solid var(--wh20, rgba(255,255,255,0.2))',
          backdropFilter: 'blur(6px)',
          opacity: hovered ? 1 : 0,
          transform: `translate(-50%, ${hovered ? '0' : '8px'})`,
          pointerEvents: hovered ? 'auto' : 'none',
        }}
      >
        회사소개 바로가기 &gt;
      </a>
    </footer>
  );
}
