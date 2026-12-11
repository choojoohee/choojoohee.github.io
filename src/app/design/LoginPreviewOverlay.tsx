'use client';

import { useState } from 'react';
import { X, Monitor, Smartphone } from 'lucide-react';
import { LoginForm, LoginPage } from './components/Login';

type Device = 'pc' | 'mobile';

interface LoginPreviewOverlayProps {
  onClose: () => void;
}

// ─── Dummy page body ──────────────────────────────────────────────────────────
function PageBody({ mobile }: { mobile?: boolean }) {
  const px = mobile ? 'px-[16px]' : 'px-[120px]';
  return (
    <div className={`w-full py-[40px] ${px} space-y-[20px]`}>
      <div className="w-full rounded-[16px] flex items-center justify-center"
        style={{ height: mobile ? 160 : 280, background: 'var(--bg600)' }}>
        <span className="text-[13px]" style={{ color: 'var(--bg300)' }}>Hero Area</span>
      </div>
      <div className="grid gap-[12px]"
        style={{ gridTemplateColumns: mobile ? 'repeat(2,1fr)' : 'repeat(4,1fr)' }}>
        {Array.from({ length: mobile ? 4 : 8 }).map((_, i) => (
          <div key={i} className="rounded-[12px]" style={{ height: mobile ? 80 : 120, background: 'var(--bg700)' }} />
        ))}
      </div>
      <div className="space-y-[10px]">
        {[80, 65, 70, 50].map((w, i) => (
          <div key={i} className="h-[12px] rounded-full" style={{ width: `${w}%`, background: 'var(--bg600)' }} />
        ))}
      </div>
    </div>
  );
}

// ─── Status bar ───────────────────────────────────────────────────────────────
function StatusBar() {
  return (
    <div className="flex items-center justify-between px-[24px] pt-[12px] pb-[4px] text-[11px] font-semibold"
      style={{ background: 'rgba(17,17,17,0.95)', color: 'var(--wh80)' }}>
      <span>9:41</span>
      <div className="flex items-center gap-[5px]">
        <svg width="17" height="12" viewBox="0 0 17 12" fill="rgba(255,255,255,0.8)">
          <rect x="0" y="8" width="3" height="4" rx="1" />
          <rect x="4.5" y="5" width="3" height="7" rx="1" />
          <rect x="9" y="2" width="3" height="10" rx="1" />
          <rect x="13.5" y="0" width="3" height="12" rx="1" fillOpacity="0.3" />
        </svg>
        <svg width="25" height="12" viewBox="0 0 25 12" fill="rgba(255,255,255,0.8)">
          <rect x="0.5" y="0.5" width="21" height="11" rx="3.5" stroke="rgba(255,255,255,0.35)" strokeWidth="1" fill="none" />
          <rect x="2" y="2" width="16" height="8" rx="2" />
          <path d="M23 4v4a2 2 0 0 0 0-4z" />
        </svg>
      </div>
    </div>
  );
}

// ─── PC Frame ─────────────────────────────────────────────────────────────────
function PcFrame() {
  const [modalOpen, setModalOpen] = useState(true);

  return (
    <div className="flex-1 overflow-auto flex flex-col items-center justify-start py-[32px] px-[24px]"
      style={{ background: 'var(--bg800)' }}>
      <div className="w-full max-w-[1280px]">
        {/* Browser chrome */}
        <div className="flex items-center gap-[8px] px-[14px] py-[10px] rounded-t-[10px] border border-b-0"
          style={{ background: 'var(--bg900)', borderColor: 'var(--bg500)' }}>
          <div className="flex gap-[6px]">
            {['#ff5f57', '#febc2e', '#28c840'].map(c => (
              <div key={c} className="size-[12px] rounded-full" style={{ background: c }} />
            ))}
          </div>
          <div className="flex-1 h-[22px] rounded-[6px] mx-[12px] flex items-center px-[10px]"
            style={{ background: 'var(--bg700)' }}>
            <span className="text-[11px]" style={{ color: 'var(--bg300)' }}>localhost:3000/qupid-ai</span>
          </div>
        </div>

        {/* Viewport */}
        <div className="relative rounded-b-[10px] border border-t-0"
          style={{ height: 600, borderColor: 'var(--bg500)', transform: 'translateZ(0)' }}>
          {/* Page background */}
          <div className="absolute inset-0 overflow-hidden rounded-b-[10px]" style={{ background: 'var(--bg)' }}>
            <div className="overflow-y-auto" style={{ height: '100%' }}>
              <PageBody />
            </div>
          </div>

          {/* Login modal */}
          {modalOpen && (
            <div className="absolute inset-0 flex items-center justify-center"
              style={{ background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)', zIndex: 20 }}>
              <div className="relative w-full overflow-hidden rounded-2xl"
                style={{ maxWidth: 360, background: 'var(--bg800)', border: '1px solid var(--wh10)', boxShadow: '0 24px 60px rgba(0,0,0,0.6)' }}>
                <button type="button" onClick={() => setModalOpen(false)}
                  className="absolute right-[14px] top-[14px] flex size-[32px] items-center justify-center rounded-lg transition-colors hover:bg-white/10"
                  style={{ color: 'var(--wh50)', zIndex: 1 }}>
                  <X size={16} />
                </button>
                <LoginForm />
              </div>
            </div>
          )}

          {/* Re-open button */}
          {!modalOpen && (
            <div className="absolute inset-0 flex items-center justify-center" style={{ zIndex: 10 }}>
              <button type="button" onClick={() => setModalOpen(true)}
                className="rounded-xl px-[20px] py-[10px] text-[14px] font-semibold text-white transition-opacity hover:opacity-80"
                style={{ background: 'var(--primary)' }}>
                로그인 모달 열기
              </button>
            </div>
          )}
        </div>

        <p className="mt-[10px] text-center text-[12px]" style={{ color: 'var(--bg300)' }}>
          Desktop — LoginModal / 모달 오버레이
        </p>
      </div>
    </div>
  );
}

// ─── Mobile Frame ─────────────────────────────────────────────────────────────
function MobileFrame() {
  return (
    <div className="flex-1 overflow-auto flex flex-col items-center justify-start py-[32px] px-[24px]"
      style={{ background: 'var(--bg800)' }}>
      <div className="relative" style={{ width: 375 }}>
        <div className="relative rounded-[44px] border-[10px] overflow-hidden"
          style={{ borderColor: '#1a1a1a', boxShadow: '0 0 0 2px #333, 0 32px 80px rgba(0,0,0,0.6)', height: 760 }}>
          <StatusBar />
          <div className="relative flex h-full flex-col overflow-hidden"
            style={{ background: 'var(--bg)', height: 'calc(760px - 28px)', transform: 'translateZ(0)' }}>
            <LoginPage />
          </div>
        </div>
        <p className="mt-[16px] text-center text-[12px]" style={{ color: 'var(--bg300)' }}>
          Mobile — 375px / 전체 화면 페이지
        </p>
      </div>
    </div>
  );
}

// ─── Main Overlay ─────────────────────────────────────────────────────────────
export function LoginPreviewOverlay({ onClose }: LoginPreviewOverlayProps) {
  const [device, setDevice] = useState<Device>('pc');

  return (
    <div className="fixed inset-0 z-[200] flex flex-col" style={{ background: '#0d0d0d' }}>
      {/* Top bar */}
      <div className="flex h-[52px] shrink-0 items-center justify-between border-b px-[20px]"
        style={{ background: 'var(--bg1000)', borderColor: 'var(--wh10)' }}>
        <div className="flex items-center gap-[10px]">
          <button type="button" onClick={onClose}
            className="size-[32px] flex items-center justify-center rounded-lg transition-colors hover:bg-white/10"
            style={{ color: 'var(--wh60)' }}>
            <X size={18} />
          </button>
          <div className="w-px h-[18px]" style={{ background: 'var(--wh10)' }} />
          <span className="text-[14px] font-semibold" style={{ color: 'var(--wh80)' }}>Login</span>
          <span className="text-[13px]" style={{ color: 'var(--bg300)' }}>실제화면 예시</span>
        </div>

        <div className="flex items-center gap-[2px] rounded-[10px] p-[3px]" style={{ background: 'var(--bg800)' }}>
          {([
            { key: 'pc', icon: <Monitor size={15} />, label: 'PC' },
            { key: 'mobile', icon: <Smartphone size={15} />, label: 'Mobile' },
          ] as const).map(({ key, icon, label }) => (
            <button key={key} type="button" onClick={() => setDevice(key)}
              className="flex items-center gap-[6px] rounded-[7px] px-[12px] py-[6px] text-[12px] font-semibold transition-all"
              style={device === key ? { background: 'var(--primary)', color: 'white' } : { color: 'var(--bg200)' }}>
              {icon}{label}
            </button>
          ))}
        </div>

        <span className="rounded-full px-[10px] py-[4px] text-[11px] font-medium"
          style={{ background: 'var(--bg700)', color: 'var(--bg200)' }}>
          {device === 'pc' ? '모달 오버레이' : '375px · 전체 페이지'}
        </span>
      </div>

      {device === 'pc' ? <PcFrame /> : <MobileFrame />}
    </div>
  );
}
