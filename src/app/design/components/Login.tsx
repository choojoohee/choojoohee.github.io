'use client';

import { useState, useEffect, useRef } from 'react';
import { X, ChevronLeft } from 'lucide-react';
import clsx from 'clsx';
import { cn } from '@/lib/utils';
import Input from '@/app/design/components/Input';
import Button from '@/app/design/components/Button';
import { Checkbox } from './Checkbox';
import { SignUpFlowPanel, type SignUpFlowPanelHandle } from '@/app/design/SignUpFlow';

type LoginView = 'login' | 'signup';

// ─── Social login icons ───────────────────────────────────────────────────────
function KakaoIcon() {
  return (
    <svg width="22" height="21" viewBox="0 0 22 21" fill="none">
      <path
        d="M11 0C4.925 0 0 3.895 0 8.7c0 3.11 1.98 5.84 4.97 7.39L3.8 20.37c-.1.36.3.65.6.43l5.27-3.52c.43.05.87.08 1.33.08 6.075 0 11-3.895 11-8.7S17.075 0 11 0z"
        fill="#3A1D1D"
      />
    </svg>
  );
}

function NaverIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <path d="M11.44 10.18L8.42 5H5v10h3.56V9.82L11.58 15H15V5h-3.56v5.18z" fill="white" />
    </svg>
  );
}

function GoogleIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <path d="M19.6 10.23c0-.68-.06-1.36-.18-2H10v3.8h5.4a4.62 4.62 0 0 1-2 3.04v2.52h3.23c1.89-1.74 2.97-4.3 2.97-7.36z" fill="#4285F4"/>
      <path d="M10 20c2.7 0 4.97-.9 6.63-2.43l-3.23-2.52c-.9.6-2.04.96-3.4.96-2.6 0-4.81-1.76-5.6-4.13H1.07v2.6A10 10 0 0 0 10 20z" fill="#34A853"/>
      <path d="M4.4 11.88A6.02 6.02 0 0 1 4.09 10c0-.65.11-1.28.31-1.88V5.52H1.07A10 10 0 0 0 0 10c0 1.62.39 3.14 1.07 4.48l3.33-2.6z" fill="#FBBC05"/>
      <path d="M10 3.98c1.47 0 2.79.5 3.83 1.5l2.87-2.87C14.97.99 12.7 0 10 0A10 10 0 0 0 1.07 5.52l3.33 2.6C5.19 5.74 7.4 3.98 10 3.98z" fill="#EA4335"/>
    </svg>
  );
}

// ─── GNB 로그인 버튼 (비로그인) ───────────────────────────────────────────────
export interface LoginButtonProps {
  onClick?: () => void;
  className?: string;
}

export function LoginButton({ onClick, className }: LoginButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={clsx(
        'rounded-full px-[14px] py-[5px] text-[14px] font-semibold leading-[20px] transition-colors hover:bg-white/90 active:bg-white/80',
        className,
      )}
      style={{ background: 'white', color: '#111111' }}
    >
      로그인
    </button>
  );
}

// ─── Inner form (shared between PC and Mobile) ───────────────────────────────
interface LoginFormProps {
  onClose?: () => void;
  onLoginSuccess?: () => void;
  onSignUp?: () => void;
  mobile?: boolean;
}

export function LoginForm({ onClose, onLoginSuccess, onSignUp, mobile = false }: LoginFormProps) {
  const [saveId, setSaveId] = useState(true);
  const [autoLogin, setAutoLogin] = useState(true);
  const [account, setAccount] = useState('');
  const [password, setPassword] = useState('');

  return (
    <div
      className="flex w-full flex-col"
      style={{
        padding: mobile ? '0 20px 40px' : '36px 32px 32px',
        maxWidth: mobile ? '100%' : 400,
      }}
    >
      {/* Title */}
      <h2
        className="mb-6 text-center text-[22px] font-bold"
        style={{ color: 'var(--wh100)' }}
      >
        로그인
      </h2>

      {/* Account input */}
      <div className="mb-3">
        <Input
          type="text"
          placeholder="휴대폰번호 혹은 이메일 입력"
          value={account}
          onChange={e => setAccount(e.target.value)}
        />
      </div>

      {/* Password input */}
      <div className="mb-4">
        <Input
          type="password"
          placeholder="비밀번호"
          value={password}
          onChange={e => setPassword(e.target.value)}
        />
      </div>

      {/* Checkboxes */}
      <div className="mb-5 flex items-center gap-5">
        <Checkbox
          checked={saveId}
          onChange={setSaveId}
          label="아이디 저장"
          size="sm"
        />
        <Checkbox
          checked={autoLogin}
          onChange={setAutoLogin}
          label="자동 로그인"
          size="sm"
        />
      </div>

      {/* Login button */}
      <Button
        className="w-full"
        variant="primary"
        size="lg"
        shape="rect"
        onClick={() => onLoginSuccess?.()}
      >
        로그인
      </Button>

      {/* Social logins */}
      <div className="my-6 flex items-center justify-center gap-4">
        {/* Kakao */}
        <div className="relative">
          <div
            className="absolute left-1/2 -translate-x-1/2 flex items-center justify-center rounded-full px-[6px] py-[2px] text-[9px] font-semibold whitespace-nowrap"
            style={{
              bottom: 'calc(100% + 4px)',
              background: '#FEE500',
              color: '#3A1D1D',
            }}
          >
            최근 로그인
          </div>
          <button
            type="button"
            className="flex size-[52px] items-center justify-center rounded-full transition-opacity hover:opacity-85"
            style={{ background: '#FEE500', outline: '2px solid rgba(255,255,255,0.2)', outlineOffset: 2 }}
          >
            <KakaoIcon />
          </button>
        </div>
        {/* Naver */}
        <button
          type="button"
          className="flex size-[52px] items-center justify-center rounded-full transition-opacity hover:opacity-85"
          style={{ background: '#03C75A' }}
        >
          <NaverIcon />
        </button>
        {/* Google */}
        <button
          type="button"
          className="flex size-[52px] items-center justify-center rounded-full border transition-opacity hover:opacity-85"
          style={{ background: 'white', borderColor: 'rgba(0,0,0,0.1)' }}
        >
          <GoogleIcon />
        </button>
      </div>

      {/* Bottom links */}
      <div
        className="flex items-center justify-center gap-0 text-[13px]"
        style={{ color: 'var(--wh40)' }}
      >
        {[
          { label: '회원가입', action: onSignUp },
          { label: '아이디 찾기', action: undefined },
          { label: '비밀번호 찾기', action: undefined },
        ].map((link, i) => (
          <span key={link.label} className="flex items-center">
            {i > 0 && <span className="mx-[10px]">|</span>}
            <button
              type="button"
              onClick={link.action}
              className="transition-colors hover:text-white"
              style={{ color: 'var(--wh50)' }}
            >
              {link.label}
            </button>
          </span>
        ))}
      </div>
    </div>
  );
}

// ─── PC Modal ─────────────────────────────────────────────────────────────────
export interface LoginModalProps {
  open?: boolean;
  onClose?: () => void;
  onLoginSuccess?: () => void;
}

export function LoginModal({ open = true, onClose, onLoginSuccess }: LoginModalProps) {
  const [view, setView] = useState<LoginView>('login');

  useEffect(() => {
    if (!open) setView('login');
  }, [open]);

  if (!open) return null;

  if (view === 'signup') {
    return (
      <div
        className="fixed inset-x-0 bottom-0 top-[48px] z-[200] flex flex-col overflow-hidden"
        style={{ background: 'var(--bg)' }}
      >
        <SignUpFlowPanel
          embedded
          onExit={() => setView('login')}
          onLoginClick={() => setView('login')}
        />
      </div>
    );
  }

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center p-[20px]"
      style={{ background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)' }}
      onClick={e => { if (e.target === e.currentTarget) onClose?.(); }}
    >
      <div
        className="relative flex w-full flex-col overflow-hidden rounded-2xl"
        style={{
          maxWidth: 360,
          maxHeight: 'min(90vh, 860px)',
          background: 'var(--bg800)',
          border: '1px solid var(--wh10)',
          boxShadow: '0 24px 60px rgba(0,0,0,0.6)',
        }}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-[14px] top-[14px] flex size-[32px] items-center justify-center rounded-lg transition-colors hover:bg-white/10"
          style={{ color: 'var(--wh50)', zIndex: 2 }}
        >
          <X size={18} />
        </button>

        <div className="min-h-0 flex-1 overflow-y-auto scrollbar-custom">
          <LoginForm
            onClose={onClose}
            onSignUp={() => setView('signup')}
            onLoginSuccess={() => {
              onLoginSuccess?.();
              onClose?.();
            }}
          />
        </div>
      </div>
    </div>
  );
}

// ─── Mobile Page ──────────────────────────────────────────────────────────────
export interface LoginPageProps {
  onBack?: () => void;
  onLoginSuccess?: () => void;
}

export function LoginPage({ onBack, onLoginSuccess }: LoginPageProps) {
  const [view, setView] = useState<LoginView>('login');
  const signupRef = useRef<SignUpFlowPanelHandle>(null);

  return (
    <div className="flex h-full w-full flex-col" style={{ background: 'var(--bg)' }}>
      <div
        className="flex h-[52px] shrink-0 items-center px-[8px]"
        style={{ borderBottom: view === 'signup' ? undefined : '1px solid var(--wh10)' }}
      >
        <button
          type="button"
          onClick={() => {
            if (view === 'signup') {
              if (signupRef.current?.tryGoBack()) return;
              setView('login');
              return;
            }
            onBack?.();
          }}
          className="flex size-[40px] items-center justify-center rounded-lg transition-colors hover:bg-white/10"
          style={{ color: 'var(--wh70)' }}
        >
          <ChevronLeft size={22} />
        </button>
      </div>

      <div className={cn('flex min-h-0 flex-1 flex-col', view === 'signup' ? 'overflow-hidden' : 'overflow-y-auto')}>
        {view === 'signup' ? (
          <SignUpFlowPanel
            ref={signupRef}
            embedded
            mobile
            onExit={() => setView('login')}
            onLoginClick={() => setView('login')}
          />
        ) : (
          <div className="flex flex-1 flex-col justify-center">
            <LoginForm
              mobile
              onClose={onBack}
              onSignUp={() => setView('signup')}
              onLoginSuccess={() => {
                onLoginSuccess?.();
                onBack?.();
              }}
            />
          </div>
        )}
      </div>
    </div>
  );
}
