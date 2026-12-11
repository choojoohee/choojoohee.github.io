'use client';

import { useState } from 'react';
import { X, Monitor, Smartphone } from 'lucide-react';
import { Gnb } from './components/Gnb';

type Device = 'pc' | 'mobile';

interface GnbPreviewOverlayProps {
  onClose: () => void;
}

// ─── 더미 페이지 콘텐츠 ────────────────────────────────────────────────────────
function PageBody({ mobile }: { mobile?: boolean }) {
  const px = mobile ? 'px-[16px]' : 'px-[120px]';
  return (
    <div className={`w-full py-[40px] ${px} space-y-[20px]`}>
      {/* Hero skeleton */}
      <div
        className="w-full rounded-[16px] flex items-center justify-center"
        style={{
          height: mobile ? '160px' : '280px',
          background: 'var(--bg600)',
        }}
      >
        <span className="text-[13px]" style={{ color: 'var(--bg300)' }}>
          Hero Area
        </span>
      </div>
      {/* Card row skeleton */}
      <div
        className="grid gap-[12px]"
        style={{ gridTemplateColumns: mobile ? 'repeat(2, 1fr)' : 'repeat(4, 1fr)' }}
      >
        {Array.from({ length: mobile ? 4 : 8 }).map((_, i) => (
          <div
            key={i}
            className="rounded-[12px]"
            style={{ height: mobile ? '80px' : '120px', background: 'var(--bg700)' }}
          />
        ))}
      </div>
      {/* Text block skeleton */}
      <div className="space-y-[10px]">
        {[80, 65, 70, 50].map((w, i) => (
          <div
            key={i}
            className="h-[12px] rounded-full"
            style={{ width: `${w}%`, background: 'var(--bg600)' }}
          />
        ))}
      </div>
      {/* Second card row */}
      <div
        className="grid gap-[12px]"
        style={{ gridTemplateColumns: mobile ? '1fr' : 'repeat(3, 1fr)' }}
      >
        {Array.from({ length: mobile ? 3 : 3 }).map((_, i) => (
          <div
            key={i}
            className="rounded-[12px]"
            style={{ height: mobile ? '100px' : '160px', background: 'var(--bg700)' }}
          />
        ))}
      </div>
    </div>
  );
}

// ─── PC 프리뷰 ─────────────────────────────────────────────────────────────────
function PcFrame() {
  return (
    <div className="flex-1 overflow-auto flex flex-col items-center justify-start py-[32px] px-[24px]"
      style={{ background: 'var(--bg800)' }}
    >
      {/* Browser chrome mockup */}
      <div className="w-full max-w-[1280px]">
        {/* Browser titlebar */}
        <div
          className="flex items-center gap-[8px] px-[14px] py-[10px] rounded-t-[10px] border border-b-0"
          style={{ background: 'var(--bg900)', borderColor: 'var(--bg500)' }}
        >
          <div className="flex gap-[6px]">
            {['#ff5f57', '#febc2e', '#28c840'].map((c) => (
              <div key={c} className="size-[12px] rounded-full" style={{ background: c }} />
            ))}
          </div>
          <div
            className="flex-1 h-[22px] rounded-[6px] mx-[12px] flex items-center px-[10px]"
            style={{ background: 'var(--bg700)' }}
          >
            <span className="text-[11px]" style={{ color: 'var(--bg300)' }}>
              localhost:3000/qupid-ai
            </span>
          </div>
        </div>

        {/* Viewport — GNB layer is separate so mega menu can overflow content.
            transform → fixed 자식(AI 챗봇 드로어)의 컨테이닝 블록 역할 */}
        <div
          className="relative rounded-b-[10px] border border-t-0"
          style={{ height: '600px', borderColor: 'var(--bg500)', transform: 'translateZ(0)' }}
        >
          {/* Content area — clipped to frame shape */}
          <div
            className="absolute inset-0 overflow-hidden rounded-b-[10px]"
            style={{ background: 'var(--bg)' }}
          >
            <div className="overflow-y-auto scrollbar-custom" style={{ height: '100%', paddingTop: '48px' }}>
              <PageBody />
            </div>
          </div>
          {/* GNB layer — above content, mega menu not clipped */}
          <div className="absolute top-0 left-0 right-0" style={{ zIndex: 20 }}>
            <Gnb userName="김상은" activeNav="고등" />
          </div>
        </div>

        {/* Size label */}
        <p className="mt-[10px] text-center text-[12px]" style={{ color: 'var(--bg300)' }}>
          Desktop — 1440px 기준 / px-[120px]
        </p>
      </div>
    </div>
  );
}

// ─── Mobile 프리뷰 ─────────────────────────────────────────────────────────────
function MobileFrame() {
  return (
    <div
      className="flex-1 overflow-auto flex flex-col items-center justify-start py-[32px] px-[24px]"
      style={{ background: 'var(--bg800)' }}
    >
      {/* Phone frame */}
      <div className="relative" style={{ width: '375px' }}>
        {/* Phone bezel */}
        <div
          className="relative rounded-[44px] border-[10px] overflow-hidden"
          style={{
            borderColor: '#1a1a1a',
            boxShadow: '0 0 0 2px #333, 0 32px 80px rgba(0,0,0,0.6)',
            height: '760px',
          }}
        >
          {/* Status bar */}
          <div
            className="flex items-center justify-between px-[24px] pt-[12px] pb-[4px] text-[11px] font-semibold"
            style={{ background: 'rgba(17,17,17,0.95)', color: 'var(--wh80)' }}
          >
            <span>9:41</span>
            <div className="flex items-center gap-[5px]">
              {/* Signal bars */}
              <svg width="17" height="12" viewBox="0 0 17 12" fill="rgba(255,255,255,0.8)">
                <rect x="0" y="8" width="3" height="4" rx="1"/>
                <rect x="4.5" y="5" width="3" height="7" rx="1"/>
                <rect x="9" y="2" width="3" height="10" rx="1"/>
                <rect x="13.5" y="0" width="3" height="12" rx="1" fillOpacity="0.3"/>
              </svg>
              {/* WiFi */}
              <svg width="16" height="12" viewBox="0 0 16 12" fill="rgba(255,255,255,0.8)">
                <path d="M8 9.5a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zM8 6C9.9 6 11.6 6.8 12.8 8L14 6.8C12.5 5.3 10.4 4.4 8 4.4S3.5 5.3 2 6.8L3.2 8C4.4 6.8 6.1 6 8 6zM8 2.8c3 0 5.7 1.2 7.7 3.2L17 4.6C14.7 2.3 11.5 1 8 1S1.3 2.3-1 4.6L0.3 6c2-2 4.7-3.2 7.7-3.2z"/>
              </svg>
              {/* Battery */}
              <svg width="25" height="12" viewBox="0 0 25 12" fill="rgba(255,255,255,0.8)">
                <rect x="0.5" y="0.5" width="21" height="11" rx="3.5" stroke="rgba(255,255,255,0.35)" strokeWidth="1" fill="none"/>
                <rect x="2" y="2" width="16" height="8" rx="2" fill="rgba(255,255,255,0.8)"/>
                <path d="M23 4v4a2 2 0 0 0 0-4z"/>
              </svg>
            </div>
          </div>

          {/* Page content area — transform creates a containing block for fixed children */}
          <div
            className="relative overflow-hidden"
            style={{ background: 'var(--bg)', height: 'calc(760px - 28px)', transform: 'translateZ(0)' }}
          >
            {/* Sticky GNB */}
            <div className="sticky top-0 z-10 w-full">
              <Gnb mobile userName="김상은" />
            </div>
            {/* Scrollable content */}
            <div
              className="overflow-y-auto scrollbar-hide"
              style={{ height: 'calc(100% - 48px)' }}
            >
              <PageBody mobile />
            </div>
          </div>

        </div>

        {/* Size label */}
        <p className="mt-[16px] text-center text-[12px]" style={{ color: 'var(--bg300)' }}>
          Mobile — 375px / 햄버거 메뉴
        </p>
      </div>
    </div>
  );
}

// ─── Main Overlay ──────────────────────────────────────────────────────────────
export function GnbPreviewOverlay({ onClose }: GnbPreviewOverlayProps) {
  const [device, setDevice] = useState<Device>('pc');

  return (
    <div className="fixed inset-0 z-[200] flex flex-col" style={{ background: '#0d0d0d' }}>
      {/* ── Top control bar ── */}
      <div
        className="flex h-[52px] shrink-0 items-center justify-between border-b px-[20px]"
        style={{ background: 'var(--bg1000)', borderColor: 'var(--wh10)' }}
      >
        {/* Left: title */}
        <div className="flex items-center gap-[10px]">
          <button
            type="button"
            onClick={onClose}
            className="size-[32px] flex items-center justify-center rounded-lg transition-colors hover:bg-white/10"
            style={{ color: 'var(--wh60)' }}
            aria-label="닫기"
          >
            <X size={18} />
          </button>
          <div className="w-px h-[18px]" style={{ background: 'var(--wh10)' }} />
          <span className="text-[14px] font-semibold" style={{ color: 'var(--wh80)' }}>
            GNB
          </span>
          <span className="text-[13px]" style={{ color: 'var(--bg300)' }}>
            실제화면 예시
          </span>
        </div>

        {/* Center: device toggle */}
        <div
          className="flex items-center gap-[2px] rounded-[10px] p-[3px]"
          style={{ background: 'var(--bg800)' }}
        >
          {(
            [
              { key: 'pc', icon: <Monitor size={15} />, label: 'PC' },
              { key: 'mobile', icon: <Smartphone size={15} />, label: 'Mobile' },
            ] as const
          ).map(({ key, icon, label }) => (
            <button
              key={key}
              type="button"
              onClick={() => setDevice(key)}
              className="flex items-center gap-[6px] rounded-[7px] px-[12px] py-[6px] text-[12px] font-semibold transition-all"
              style={
                device === key
                  ? { background: 'var(--primary)', color: 'white' }
                  : { color: 'var(--bg200)' }
              }
            >
              {icon}
              {label}
            </button>
          ))}
        </div>

        {/* Right: spec badge */}
        <div className="flex items-center gap-[8px]">
          <span
            className="rounded-full px-[10px] py-[4px] text-[11px] font-medium"
            style={{ background: 'var(--bg700)', color: 'var(--bg200)' }}
          >
            {device === 'pc' ? '1440px · px-120' : '375px · 햄버거'}
          </span>
        </div>
      </div>

      {/* ── Preview area ── */}
      {device === 'pc' ? <PcFrame /> : <MobileFrame />}
    </div>
  );
}
