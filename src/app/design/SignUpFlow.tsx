'use client';

import Button from './components/Button';
import { BottomCTA, type BottomCTAPlacement } from './components/CTAbottom';
import Input from './components/Input';
import { StepperUI, defineStepperLabels } from './components/Stepper';
import {
  TermsAgreementWithCTA,
  type TermsAgreementItem,
} from './components/TermsAgreement';
import Modal from './Modal';
import { cn } from '@/lib/utils';
import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useState,
  type ReactNode,
} from 'react';

const SIGNUP_TERMS: TermsAgreementItem[] = [
  { id: 'terms', label: '\uc774\uc6a9\uc57d\uad00', kind: 'required' },
  { id: 'privacy', label: '\uac1c\uc778\uc815\ubcf4 \uc218\uc9d1 \ubc0f \uc774\uc6a9', kind: 'required' },
  { id: 'marketing', label: '\uad11\uace0\uc131 \uc815\ubcf4 \uc218\uc2e0', kind: 'optional' },
];

const PROFILE_LABELS = defineStepperLabels(3, [
  '\uacc4\uc815 \uc815\ubcf4',
  '\uc5ed\ud560/\uc18c\uc18d',
  '\ucd94\uac00 \uc815\ubcf4',
]);

type ScreenId =
  | 'user-type'
  | 'terms'
  | 'method'
  | 'verify'
  | 'profile-1'
  | 'profile-2'
  | 'profile-3'
  | 'complete';

const SCREEN_ORDER: ScreenId[] = [
  'user-type',
  'terms',
  'method',
  'verify',
  'profile-1',
  'profile-2',
  'profile-3',
  'complete',
];

const SCREEN_TITLES: Partial<Record<ScreenId, string>> = {
  terms: '\ud68c\uc6d0\uac00\uc785',
  verify: '\ubcf8\uc778\uc778\uc99d',
  'profile-1': '\ud68c\uc6d0\uac00\uc785',
  'profile-2': '\ud68c\uc6d0\uac00\uc785',
  'profile-3': '\ud68c\uc6d0\uac00\uc785',
};

function formatPhoneAfter010(input: string): string {
  const digits = input.replace(/\D/g, '').slice(0, 8);
  if (digits.length <= 4) return digits;
  return `${digits.slice(0, 4)}-${digits.slice(4)}`;
}

function VerificationCountdown({ resetKey }: { resetKey: number }) {
  const [sec, setSec] = useState(5 * 60);
  useEffect(() => {
    setSec(5 * 60);
  }, [resetKey]);
  useEffect(() => {
    const id = window.setInterval(() => setSec((s) => (s <= 0 ? 0 : s - 1)), 1000);
    return () => window.clearInterval(id);
  }, [resetKey]);
  const mm = String(Math.floor(sec / 60)).padStart(2, '0');
  const ss = String(sec % 60).padStart(2, '0');
  return (
    <span className="shrink-0 text-xs tabular-nums" style={{ color: 'var(--info)' }}>
      {mm}:{ss}
    </span>
  );
}

/** Max width column — embedded(PC modal): 440px, standalone: 460px */
function SignUpShell({
  children,
  maxWidth,
  fullBleed = false,
}: {
  children: ReactNode;
  maxWidth?: number;
  fullBleed?: boolean;
}) {
  return (
    <div
      className={cn(
        'relative flex w-full flex-col overflow-x-hidden bg-[var(--bg)]',
        'pb-[env(safe-area-inset-bottom)]',
        fullBleed ? 'min-h-full h-full flex-1' : 'lg:border-x lg:border-[var(--bg600)]',
        maxWidth != null && 'mx-auto w-full',
      )}
      style={maxWidth ? { maxWidth } : undefined}
    >
      {children}
    </div>
  );
}

function SignUpHeader({
  title,
  onBack,
  showBack = true,
}: {
  title?: string;
  onBack?: () => void;
  showBack?: boolean;
}) {
  return (
    <header
      className="relative flex h-12 shrink-0 items-center justify-center px-4"
      style={{ borderBottom: title ? '1px solid var(--bg600)' : undefined }}
    >
      {showBack && onBack ? (
        <button
          type="button"
          onClick={onBack}
          className="absolute left-3 flex h-10 w-10 items-center justify-center rounded-full transition-opacity hover:opacity-80"
          aria-label="\ub4a4\ub85c"
        >
          <span className="material-symbols-outlined text-[22px]" style={{ color: 'var(--wh100)' }}>
            arrow_back
          </span>
        </button>
      ) : null}
      {title ? (
        <h1 className="text-[16px] font-semibold" style={{ color: 'var(--wh100)' }}>
          {title}
        </h1>
      ) : null}
    </header>
  );
}

function LoginFooter({ onLoginClick }: { onLoginClick?: () => void }) {
  return (
    <p className="py-6 text-center text-sm" style={{ color: 'var(--bg300)' }}>
      {'\uc774\ubbf8 \uacc4\uc815\uc774 \uc788\uc73c\uc2e0\uac00\uc694? '}
      <button
        type="button"
        onClick={onLoginClick}
        className="font-semibold underline underline-offset-2"
        style={{ color: 'var(--primary)' }}
      >
        {'\ub85c\uadf8\uc778'}
      </button>
    </p>
  );
}

function LogoBlock({ size = 'lg' }: { size?: 'lg' | 'sm' }) {
  return (
    <div className={cn('mx-auto flex flex-col items-center gap-4', size === 'lg' ? 'mt-10' : 'mt-2')}>
      <img src="/qupid-ai/images/QupidAI-logo-symbol.svg" alt="" className="h-[84px] w-auto" />
      <img src="/qupid-ai/images/QupidAI-logo-Wordmark.svg" alt="Qupid AI" className="h-[19px] w-auto" />
    </div>
  );
}

export interface SignUpFlowPanelProps {
  /** LoginModal / LoginPage 에 임베드 */
  embedded?: boolean;
  /** Mobile — LoginPage 전체 화면 (헤더 숨김 · full bleed) */
  mobile?: boolean;
  /** embedded: 로그인 화면으로 돌아가기 */
  onExit?: () => void;
  /** LoginFooter · 헤더 뒤로 (첫 화면) */
  onLoginClick?: () => void;
}

export interface SignUpFlowPanelHandle {
  /** 내부 뒤로 처리 시 true */
  tryGoBack: () => boolean;
}

export const SignUpFlowPanel = forwardRef<SignUpFlowPanelHandle, SignUpFlowPanelProps>(
function SignUpFlowPanel(
  {
    embedded = false,
    mobile = false,
    onExit,
    onLoginClick,
  },
  ref,
) {
  const [screen, setScreen] = useState<ScreenId>('user-type');
  const [termsView, setTermsView] = useState<TermsAgreementItem | null>(null);

  const [phoneAfter010, setPhoneAfter010] = useState('');
  const [otp, setOtp] = useState('');
  const [smsSent, setSmsSent] = useState(false);
  const [verified, setVerified] = useState(false);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordConfirm, setPasswordConfirm] = useState('');

  const [role, setRole] = useState<'admin' | 'member'>('member');
  const [name, setName] = useState('');
  const [affiliation, setAffiliation] = useState('');
  const [inviteCode, setInviteCode] = useState('');

  const [gender, setGender] = useState<'male' | 'female'>('male');
  const [birthYear, setBirthYear] = useState('2008');
  const [birthMonth, setBirthMonth] = useState('01');
  const [birthDay, setBirthDay] = useState('15');

  const goNext = useCallback(() => {
    const idx = SCREEN_ORDER.indexOf(screen);
    if (idx < SCREEN_ORDER.length - 1) setScreen(SCREEN_ORDER[idx + 1]);
  }, [screen]);

  const goBack = useCallback(() => {
    const idx = SCREEN_ORDER.indexOf(screen);
    if (idx > 0) {
      setScreen(SCREEN_ORDER[idx - 1]);
      return;
    }
    if (embedded) {
      onExit?.();
      onLoginClick?.();
    }
  }, [screen, embedded, onExit, onLoginClick]);

  const handleLoginClick = useCallback(() => {
    onLoginClick?.();
    onExit?.();
  }, [onLoginClick, onExit]);

  useImperativeHandle(ref, () => ({
    tryGoBack: () => {
      const idx = SCREEN_ORDER.indexOf(screen);
      if (idx > 0) {
        setScreen(SCREEN_ORDER[idx - 1]);
        return true;
      }
      return false;
    },
  }), [screen]);

  const hideHeader = embedded && mobile;
  const fullBleed = embedded && mobile;
  const desktopFullPage = embedded && !mobile;
  const pageLayout = fullBleed || desktopFullPage;
  const contentPx = fullBleed ? 'px-[20px]' : 'px-5';
  const ctaPlacement: BottomCTAPlacement = 'inline';

  const phoneDigits = phoneAfter010.replace(/\D/g, '');
  const phoneComplete = phoneDigits.length === 8;
  const otpOk = /^\d{6}$/.test(otp);
  const canVerifyNext = verified || (phoneComplete && smsSent && otpOk);

  const profile1Ready =
    email.includes('@') && password.length >= 8 && password === passwordConfirm;
  const profile2Ready = name.trim().length >= 2 && affiliation.trim().length >= 1;

  const renderScreen = () => {
    switch (screen) {
      case 'user-type':
        return (
          <div className={cn('flex min-h-0 flex-1 flex-col overflow-y-auto overflow-x-hidden', contentPx)}>
            <LogoBlock />
            <p className="mt-8 text-center text-[22px] font-bold leading-snug" style={{ color: 'var(--wh100)' }}>
              Qupid AI{'\uc640 \ud568\uaed8'}
              <br />
              {'\uc2dc\uc791\ud574 \ubcfc\uae4c\uc694?'}
            </p>
            <div className="mt-8 flex flex-col gap-3">
              {[
                {
                  icon: 'child_hat',
                  title: '14\uc138 \ubbf8\ub9cc \uc77c\ubc18',
                  subtitle: '\uac1c\uc778 \uc0ac\uc6a9 \ubaa9\uc801 \ud559\uc0dd',
                  gradient: 'linear-gradient(90deg, var(--blue500), var(--blue600))',
                },
                {
                  icon: 'person',
                  title: '14\uc138 \uc774\uc0c1 \uc77c\ubc18',
                  subtitle:
                    '\uac1c\uc778 \uc0ac\uc6a9 \ubaa9\uc801\uc758 \ud559\ubd80\ubaa8, \ud559\uc0dd, \uad50\u00b7\uac15\uc0ac',
                  gradient: 'linear-gradient(90deg, var(--blue600), var(--primary600))',
                },
                {
                  icon: 'diversity_3',
                  title: '\ub2e8\uccb4',
                  subtitle:
                    '\ubc95\uc778 \uc778\uc99d\uc774 \uac00\ub2a5\ud55c \ud559\uc6d0, \ud559\uad50 \ubc95\uc778 \uacc4\uc815\uc5d0 \uc18c\uc18d\ub420 \uad50\u00b7\uac15\uc0ac',
                  gradient: 'linear-gradient(90deg, var(--primary600), var(--primary700))',
                },
              ].map((option) => (
                <button
                  key={option.title}
                  type="button"
                  onClick={goNext}
                  className="flex w-full items-center gap-[30px] rounded-2xl px-5 py-[14px] text-left transition-opacity hover:opacity-90 active:opacity-75"
                  style={{ background: option.gradient }}
                >
                  <span
                    className="material-symbols-outlined shrink-0 text-[40px] text-white"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    {option.icon}
                  </span>
                  <span className="flex flex-col gap-1">
                    <span className="text-[15px] font-semibold" style={{ color: 'var(--wh100)' }}>
                      {option.title}
                    </span>
                    <span className="text-[13px] leading-tight" style={{ color: 'var(--wh60)' }}>
                      {option.subtitle}
                    </span>
                  </span>
                </button>
              ))}
            </div>
            <div className="flex-1" />
            <LoginFooter onLoginClick={handleLoginClick} />
          </div>
        );

      case 'terms':
        return (
          <TermsAgreementWithCTA
            className="flex min-h-0 flex-1 flex-col"
            ctaPlacement={ctaPlacement}
            items={SIGNUP_TERMS}
            nextLabel={desktopFullPage ? '\ub3d9\uc758\ud558\uace0 \ud68c\uc6d0 \uac00\uc785 \uc644\ub8cc' : '\ub2e4\uc74c'}
            onView={setTermsView}
            onNext={goNext}
            header={
              <>
                <p className="mb-2 text-xs" style={{ color: 'var(--bg300)' }}>
                  {'\ud68c\uc6d0\uac00\uc785'}
                </p>
                <h2 className="mb-6 text-[22px] font-bold leading-snug tracking-tight" style={{ color: 'var(--wh100)' }}>
                  {'\ud68c\uc6d0 \uc57d\uad00\uc5d0'}
                  <br />
                  {'\ub3d9\uc758\ud574 \uc8fc\uc138\uc694.'}
                </h2>
              </>
            }
          />
        );

      case 'method':
        return (
          <div className={cn('flex min-h-0 flex-1 flex-col overflow-y-auto overflow-x-hidden', contentPx)}>
            <LogoBlock size="sm" />
            <p className="mt-6 text-center text-[20px] font-bold leading-snug" style={{ color: 'var(--wh100)' }}>
              {'\uac00\uc785 \ubc29\ubc95\uc744'}
              <br />
              {'\uc120\ud0dd\ud574 \uc8fc\uc138\uc694.'}
            </p>
            <div className="mt-8 flex flex-col gap-2.5">
              {[
                { label: '\uc774\uba54\uc77c\ub85c \uac00\uc785', icon: 'mail' },
                { label: '\ud734\ub300\uc804\ud654\ub85c \uac00\uc785', icon: 'smartphone' },
                { label: '\uce74\uce74\uc624\ub85c \uac00\uc785', icon: 'chat' },
                { label: '\ub124\uc774\ubc84\ub85c \uac00\uc785', icon: 'account_circle' },
                { label: 'Google\ub85c \uac00\uc785', icon: 'language' },
              ].map((item) => (
                <Button
                  key={item.label}
                  variant="white"
                  styleType="filled"
                  shape="rect"
                  className="w-full !justify-start gap-3 px-5"
                  onClick={goNext}
                >
                  <span className="material-symbols-outlined text-[22px]" style={{ color: 'var(--bg1000)' }}>
                    {item.icon}
                  </span>
                  <span>{item.label}</span>
                </Button>
              ))}
            </div>
            <div className="flex-1" />
            <LoginFooter onLoginClick={handleLoginClick} />
          </div>
        );

      case 'verify':
        return (
          <div className="flex min-h-0 flex-1 flex-col">
            <div className={cn('min-h-0 flex-1 overflow-y-auto overflow-x-hidden pt-4', contentPx)}>
              <p className="mb-6 text-[22px] font-bold leading-snug" style={{ color: 'var(--wh100)' }}>
                {'\ud734\ub300\uc804\ud654\ub85c'}
                <br />
                {'\ubcf8\uc778\uc778\uc99d\uc744 \uc9c4\ud589\ud574 \uc8fc\uc138\uc694.'}
              </p>
              <div className="flex min-w-0 flex-col gap-3">
                <div className="grid min-w-0 grid-cols-[minmax(0,1fr)_auto] items-start gap-2">
                  <Input
                    className="min-w-0"
                    wrapperClassName="min-w-0 w-full"
                    placeholder={'\ud734\ub300\uc804\ud654 \ubc88\ud638'}
                    aria-label={'\ud734\ub300\uc804\ud654 \ubc88\ud638'}
                    inputMode="numeric"
                    value={phoneAfter010}
                    onChange={(e) => setPhoneAfter010(formatPhoneAfter010(e.target.value))}
                    startAddon={
                      <span className="shrink-0 text-[15px] tabular-nums" style={{ color: 'var(--wh90)' }}>
                        010-
                      </span>
                    }
                  />
                  <Button
                    variant="primary"
                    shape="rect"
                    size="md"
                    className="h-12 shrink-0 px-3 text-sm"
                    disabled={!phoneComplete}
                    onClick={() => setSmsSent(true)}
                  >
                    {'\uc778\uc99d'}
                  </Button>
                </div>
                {fullBleed ? (
                  <div className="min-w-0">
                    <Input
                      className="min-w-0"
                      wrapperClassName="min-w-0 w-full"
                      placeholder={'\uc778\uc99d\ubc88\ud638 6\uc790\ub9ac'}
                      aria-label={'\uc778\uc99d\ubc88\ud638'}
                      inputMode="numeric"
                      maxLength={6}
                      value={otp}
                      onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                      endAddon={<VerificationCountdown resetKey={smsSent ? 1 : 0} />}
                      helperText={'\uc778\uc99d\ubc88\ud638\uac00 \uc624\uc9c0 \uc54a\uc73c\uba74 \uc2a4\ud338\ud568\uc744 \ud655\uc778\ud574 \uc8fc\uc138\uc694.'}
                    />
                    <Button
                      variant="primary"
                      shape="rect"
                      size="md"
                      className="mt-2 h-12 w-full"
                      disabled={!phoneComplete || !smsSent || !otpOk}
                      onClick={() => setVerified(true)}
                    >
                      {'\ud655\uc778'}
                    </Button>
                  </div>
                ) : (
                  <div className="grid min-w-0 grid-cols-[minmax(0,1fr)_auto] items-start gap-2">
                    <Input
                      className="min-w-0"
                      wrapperClassName="min-w-0 w-full"
                      placeholder={'\uc778\uc99d\ubc88\ud638 6\uc790\ub9ac'}
                      aria-label={'\uc778\uc99d\ubc88\ud638'}
                      inputMode="numeric"
                      maxLength={6}
                      value={otp}
                      onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                      endAddon={<VerificationCountdown resetKey={smsSent ? 1 : 0} />}
                      helperText={'\uc778\uc99d\ubc88\ud638\uac00 \uc624\uc9c0 \uc54a\uc73c\uba74 \uc2a4\ud338\ud568\uc744 \ud655\uc778\ud574 \uc8fc\uc138\uc694.'}
                    />
                    <Button
                      variant="primary"
                      shape="rect"
                      size="md"
                      className="h-12 shrink-0 px-5"
                      disabled={!phoneComplete || !smsSent || !otpOk}
                      onClick={() => setVerified(true)}
                    >
                      {'\ud655\uc778'}
                    </Button>
                  </div>
                )}
                {verified ? (
                  <div
                    className="flex items-center gap-2 rounded-xl px-4 py-3"
                    style={{ backgroundColor: 'var(--primary200)' }}
                  >
                    <span
                      className="material-symbols-outlined text-[20px]"
                      style={{ color: 'var(--primary)', fontVariationSettings: "'FILL' 1" }}
                    >
                      check_circle
                    </span>
                    <span className="text-sm font-medium" style={{ color: 'var(--primary700)' }}>
                      {'\ubcf8\uc778\uc778\uc99d\uc774 \uc644\ub8cc\ub418\uc5c8\uc2b5\ub2c8\ub2e4.'}
                    </span>
                  </div>
                ) : null}
              </div>
            </div>
            <BottomCTA
              placement={ctaPlacement}
              className={contentPx}
              type={canVerifyNext ? 'enabled' : 'disable'}
              primaryLabel={'\ub2e4\uc74c'}
              onPrimaryClick={canVerifyNext ? goNext : undefined}
            />
          </div>
        );

      case 'profile-1':
        return (
          <div className="flex min-h-0 flex-1 flex-col">
            <div className={cn('min-h-0 flex-1 overflow-y-auto overflow-x-hidden pt-2', contentPx)}>
              <StepperUI type={3} currentStep={1} labels={PROFILE_LABELS} className="mb-8" />
              <div className="flex min-w-0 flex-col gap-4">
                <div className="grid min-w-0 grid-cols-[minmax(0,1fr)_auto] items-start gap-2">
                  <Input
                    label={'\uc774\uba54\uc77c'}
                    type="email"
                    placeholder={'\uc774\uba54\uc77c \uc8fc\uc18c'}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="min-w-0"
                    wrapperClassName="min-w-0 w-full"
                  />
                  <Button variant="primary" shape="rect" size="md" className="mt-7 h-12 shrink-0 px-2.5 text-xs whitespace-nowrap">
                    {'\uc911\ubcf5\ud655\uc778'}
                  </Button>
                </div>
                <Input
                  label={'\ube44\ubc00\ubc88\ud638'}
                  type="password"
                  placeholder={'\ube44\ubc00\ubc88\ud638 (8\uc790 \uc774\uc0c1)'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <Input
                  label={'\ube44\ubc00\ubc88\ud638 \ud655\uc778'}
                  type="password"
                  placeholder={'\ube44\ubc00\ubc88\ud638 \uc7ac\uc785\ub825'}
                  value={passwordConfirm}
                  onChange={(e) => setPasswordConfirm(e.target.value)}
                />
              </div>
            </div>
            <BottomCTA
              placement={ctaPlacement}
              className={contentPx}
              type={profile1Ready ? 'enabled' : 'disable'}
              primaryLabel={'\ub2e4\uc74c'}
              onPrimaryClick={profile1Ready ? goNext : undefined}
            />
          </div>
        );

      case 'profile-2':
        return (
          <div className="flex min-h-0 flex-1 flex-col">
            <div className={cn('min-h-0 flex-1 overflow-y-auto overflow-x-hidden pt-2', contentPx)}>
              <StepperUI type={3} currentStep={2} labels={PROFILE_LABELS} className="mb-8" />
              <p className="mb-4 text-sm font-medium" style={{ color: 'var(--bg200)' }}>
                {'\uc5ed\ud560\uc744 \uc120\ud0dd\ud574 \uc8fc\uc138\uc694.'}
              </p>
              <div className="mb-6 grid grid-cols-2 gap-3">
                {(
                  [
                    { id: 'admin' as const, title: '\uad00\ub9ac\uc790', desc: '\ub2e8\uccb4\u00b7\uae30\uad00 \uad00\ub9ac' },
                    { id: 'member' as const, title: '\uc18c\uc18d \ud68c\uc6d0', desc: '\ucd08\ub300 \ucf54\ub4dc\ub85c \uac00\uc785' },
                  ] as const
                ).map((item) => {
                  const selected = role === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setRole(item.id)}
                      className={cn(
                        'rounded-xl border-2 px-3 py-4 text-left transition-colors',
                        selected ? 'border-[var(--primary)]' : 'border-[var(--bg500)]',
                      )}
                      style={{ background: selected ? 'var(--primary10)' : 'var(--bg700)' }}
                    >
                      <p className="text-[15px] font-semibold" style={{ color: 'var(--wh100)' }}>
                        {item.title}
                      </p>
                      <p className="mt-1 text-xs" style={{ color: 'var(--bg300)' }}>
                        {item.desc}
                      </p>
                    </button>
                  );
                })}
              </div>
              <div className="flex flex-col gap-4">
                <Input
                  label={'\uc774\ub984'}
                  placeholder={'\uc2e4\uba85 \uc785\ub825'}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
                <Input
                  label={'\uc18c\uc18d'}
                  placeholder={'\ud559\uad50\u00b7\uae30\uad00 \uac80\uc0c9'}
                  value={affiliation}
                  onChange={(e) => setAffiliation(e.target.value)}
                  endAddon={
                    <span className="material-symbols-outlined text-[22px]" style={{ color: 'var(--bg300)' }}>
                      search
                    </span>
                  }
                />
                <div className="flex items-stretch gap-2">
                  <Input
                    label={'\ucd08\ub300 \ucf54\ub4dc'}
                    placeholder={'\ucd08\ub300 \ucf54\ub4dc \uc785\ub825'}
                    value={inviteCode}
                    onChange={(e) => setInviteCode(e.target.value)}
                    className="min-w-0 flex-1"
                    wrapperClassName="w-full"
                  />
                  <Button variant="primary" shape="rect" size="md" className="mt-7 h-12 shrink-0 px-4">
                    {'\ud655\uc778'}
                  </Button>
                </div>
              </div>
            </div>
            <BottomCTA
              placement={ctaPlacement}
              className={contentPx}
              type={profile2Ready ? 'enabled' : 'disable'}
              primaryLabel={'\ub2e4\uc74c'}
              onPrimaryClick={profile2Ready ? goNext : undefined}
            />
          </div>
        );

      case 'profile-3':
        return (
          <div className="flex min-h-0 flex-1 flex-col">
            <div className={cn('min-h-0 flex-1 overflow-y-auto overflow-x-hidden pt-2', contentPx)}>
              <StepperUI type={3} currentStep={3} labels={PROFILE_LABELS} className="mb-8" />
              <p className="mb-3 text-sm font-medium" style={{ color: 'var(--bg200)' }}>
                {'\uc131\ubcc4'}
              </p>
              <div className="mb-6 flex gap-2">
                {(
                  [
                    { id: 'male' as const, label: '\ub0a8\uc131' },
                    { id: 'female' as const, label: '\uc5ec\uc131' },
                  ] as const
                ).map((g) => (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => setGender(g.id)}
                    className={cn(
                      'flex-1 rounded-xl border py-3 text-sm font-semibold transition-colors',
                      gender === g.id ? 'border-[var(--primary)]' : 'border-[var(--bg500)]',
                    )}
                    style={{
                      background: gender === g.id ? 'var(--primary)' : 'var(--bg700)',
                      color: gender === g.id ? 'var(--wh100)' : 'var(--bg200)',
                    }}
                  >
                    {g.label}
                  </button>
                ))}
              </div>
              <p className="mb-3 text-sm font-medium" style={{ color: 'var(--bg200)' }}>
                {'\uc0dd\ub144\uc6d4\uc77c'}
              </p>
              <div className="mb-6 grid grid-cols-3 gap-2">
                <select
                  value={birthYear}
                  onChange={(e) => setBirthYear(e.target.value)}
                  className="h-12 rounded-lg border px-3 text-[15px] outline-none focus:border-[var(--primary)]"
                  style={{ borderColor: 'var(--bg500)', background: 'var(--bg600)', color: 'var(--wh90)' }}
                >
                  {['2010', '2009', '2008', '2007', '2006'].map((y) => (
                    <option key={y} value={y}>
                      {y}
                      {'\ub144'}
                    </option>
                  ))}
                </select>
                <select
                  value={birthMonth}
                  onChange={(e) => setBirthMonth(e.target.value)}
                  className="h-12 rounded-lg border px-3 text-[15px] outline-none focus:border-[var(--primary)]"
                  style={{ borderColor: 'var(--bg500)', background: 'var(--bg600)', color: 'var(--wh90)' }}
                >
                  {Array.from({ length: 12 }, (_, i) => String(i + 1).padStart(2, '0')).map((m) => (
                    <option key={m} value={m}>
                      {m}
                      {'\uc6d4'}
                    </option>
                  ))}
                </select>
                <select
                  value={birthDay}
                  onChange={(e) => setBirthDay(e.target.value)}
                  className="h-12 rounded-lg border px-3 text-[15px] outline-none focus:border-[var(--primary)]"
                  style={{ borderColor: 'var(--bg500)', background: 'var(--bg600)', color: 'var(--wh90)' }}
                >
                  {Array.from({ length: 28 }, (_, i) => String(i + 1).padStart(2, '0')).map((d) => (
                    <option key={d} value={d}>
                      {d}
                      {'\uc77c'}
                    </option>
                  ))}
                </select>
              </div>
              <Input
                label={'\ud734\ub300\uc804\ud654'}
                value={`010-${phoneAfter010 || '1234-5678'}`}
                disabled
                tone="done"
              />
            </div>
            <BottomCTA
              placement={ctaPlacement}
              className={contentPx}
              type="enabled"
              primaryLabel={'\ud68c\uc6d0\uac00\uc785'}
              onPrimaryClick={goNext}
            />
          </div>
        );

      case 'complete':
        return (
          <div className="flex flex-1 flex-col px-5 pb-6">
            <div className="flex flex-1 flex-col items-center justify-center text-center">
              <div
                className="mb-8 flex h-40 w-40 items-center justify-center rounded-full"
                style={{ background: 'radial-gradient(circle, var(--primary40) 0%, transparent 70%)' }}
              >
                <img src="/qupid-ai/images/QupidAI-logo.svg" alt="" className="h-auto w-28" />
              </div>
              <h2 className="text-[24px] font-bold leading-snug" style={{ color: 'var(--wh100)' }}>
                {'\uac00\uc785\uc744'}
                <br />
                {'\ucd95\ud558\ub4dc\ub824\uc694!'}
              </h2>
              <p className="mt-4 text-sm leading-relaxed" style={{ color: 'var(--bg200)' }}>
                {'\uc774\uc81c Qupid AI\uc758 \ub9de\ucda4 \uc11c\ube44\uc2a4\ub97c'}
                <br />
                {'\uc774\uc6a9\ud574 \ubcf4\uc138\uc694.'}
              </p>
            </div>
            <div className="flex flex-col gap-2">
              <Button className="w-full" onClick={() => setScreen('user-type')}>
                {'\ub098\uc758 \ub9de\ucda4 \uc124\uc815 \uc54c\uc544\ubcf4\uae30'}
              </Button>
              <Button
                variant="primary"
                styleType="outline"
                shape="rect"
                className="w-full"
                onClick={() => setScreen('user-type')}
              >
                {'\uc11c\ube44\uc2a4 \ubc14\ub85c\uac00\uae30'}
              </Button>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  const headerTitle =
    (screen === 'user-type' || screen === 'method') && embedded
      ? '\ud68c\uc6d0\uac00\uc785'
      : SCREEN_TITLES[screen];
  const showHeaderBack =
    !hideHeader && screen !== 'complete' && (screen !== 'user-type' || embedded);

  const shellMaxWidth = fullBleed ? undefined : embedded ? (desktopFullPage ? 480 : 440) : 460;

  return (
    <div className={cn('flex w-full min-w-0 flex-col', pageLayout ? 'h-full min-h-0 flex-1' : 'h-full min-h-0 flex-1')}>
      <div
        className={cn(
          'flex min-h-0 min-w-0 flex-1 flex-col',
          pageLayout ? 'h-full overflow-hidden' : 'overflow-y-auto overscroll-y-contain',
        )}
      >
        <div
          className={cn(
            'flex w-full',
            pageLayout ? 'min-h-full h-full' : 'min-h-full justify-center',
            !pageLayout && (mobile ? 'px-[20px]' : embedded ? 'px-0' : 'px-5 lg:px-0'),
            desktopFullPage && 'justify-center',
          )}
        >
          <SignUpShell maxWidth={shellMaxWidth} fullBleed={pageLayout}>
            {!hideHeader && (
              headerTitle ? (
                <SignUpHeader title={headerTitle} onBack={goBack} showBack={showHeaderBack} />
              ) : (
                <SignUpHeader showBack={showHeaderBack} onBack={goBack} />
              )
            )}
            <div className={cn('flex min-h-0 flex-1 flex-col', pageLayout && 'h-full min-h-0')}>
              {renderScreen()}
            </div>
          </SignUpShell>
        </div>
      </div>

      <Modal
        isOpen={termsView !== null}
        onClose={() => setTermsView(null)}
        title={termsView?.label}
      >
        <p className="text-sm leading-6" style={{ color: 'var(--bg200)' }}>
          {termsView ? `${termsView.label} terms content.` : ''}
        </p>
      </Modal>
    </div>
  );
});

SignUpFlowPanel.displayName = 'SignUpFlowPanel';

export default function SignUpFlow() {
  return <SignUpFlowPanel />;
}
