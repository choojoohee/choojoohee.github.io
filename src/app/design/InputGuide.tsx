'use client';

import Button from './components/Button';
import {
  EmailAddressSplitRow,
  EmailDomainSelect,
  EmailLocalPart,
} from './components/EmailAddressFields';
import Input, { InputFileUpload, Validation } from './components/Input';
import { GuideHeader } from './GuideHeader';
import { GuideSection } from './GuideSectionComponent';
import { useEffect, useState } from 'react';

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

function formatPhoneAfter010(input: string): string {
  const digits = input.replace(/\D/g, '').slice(0, 8);
  if (digits.length <= 4) return digits;
  return `${digits.slice(0, 4)}-${digits.slice(4)}`;
}

/** 가이드용 본인인증 플로우 데모 */
function VerificationIdentityForm() {
  const [showPhoneAuthBtn, setShowPhoneAuthBtn] = useState(true);
  const [phoneAfter010, setPhoneAfter010] = useState('');
  const [otp, setOtp] = useState('');
  const [smsNonce, setSmsNonce] = useState(0);
  const [verified, setVerified] = useState(false);

  const phoneDigits = phoneAfter010.replace(/\D/g, '');
  const phoneComplete = phoneDigits.length === 8;
  const otpOk = /^\d{6}$/.test(otp);
  const canRequestSms = phoneComplete;
  const smsReady = !showPhoneAuthBtn || smsNonce > 0;
  const canConfirm = phoneComplete && smsReady && otpOk;
  const timerKey = showPhoneAuthBtn ? smsNonce : phoneComplete ? 1 : 0;

  const resetFlow = () => {
    setVerified(false);
    setPhoneAfter010('');
    setOtp('');
    setSmsNonce(0);
    setShowPhoneAuthBtn(true);
  };

  if (verified) {
    return (
      <div className="flex w-full max-w-sm flex-col gap-3">
        <div
          className="flex items-center justify-between gap-3 rounded-xl px-4 py-3.5"
          style={{ backgroundColor: 'var(--primary200)' }}
        >
          <span className="text-[15px] font-semibold" style={{ color: 'var(--primary700)' }}>
            010- {formatPhoneAfter010(phoneAfter010)}
          </span>
          <span className="flex items-center gap-1.5 text-sm font-semibold" style={{ color: 'var(--primary)' }}>
            <span
              className="flex h-6 w-6 items-center justify-center rounded-full"
              style={{ backgroundColor: 'var(--primary)' }}
            >
              <span
                className="material-symbols-outlined text-[16px] leading-none text-[var(--wh100)]"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                check
              </span>
            </span>
            인증
          </span>
        </div>
        <button
          type="button"
          onClick={resetFlow}
          className="self-start text-xs underline underline-offset-2"
          style={{ color: 'var(--bg200)' }}
        >
          다시 입력하기
        </button>
      </div>
    );
  }

  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <label
        className="flex cursor-pointer select-none items-center gap-2 self-start text-xs"
        style={{ color: 'var(--bg200)' }}
      >
        <input
          type="checkbox"
          checked={showPhoneAuthBtn}
          onChange={(e) => setShowPhoneAuthBtn(e.target.checked)}
          className="accent-[var(--primary)]"
        />
        인증 버튼 표시 (끄면 번호만 맞으면 OTP 확인 가능)
      </label>

      <div className="flex items-stretch gap-2">
        <Input
          className="min-w-0 flex-1"
          wrapperClassName="w-full"
          placeholder="휴대전화 번호"
          aria-label="휴대전화 번호"
          inputMode="numeric"
          autoComplete="tel-national"
          value={phoneAfter010}
          onChange={(e) => setPhoneAfter010(formatPhoneAfter010(e.target.value))}
          startAddon={
            <span className="shrink-0 text-[15px] tabular-nums" style={{ color: 'var(--wh90)' }}>
              010-
            </span>
          }
        />
        {showPhoneAuthBtn ? (
          <Button
            variant="primary"
            shape="rect"
            size="md"
            className="h-12 shrink-0 px-4"
            disabled={!canRequestSms}
            onClick={() => setSmsNonce((n) => n + 1)}
          >
            인증
          </Button>
        ) : null}
      </div>

      <div className="flex items-stretch gap-2">
        <Input
          className="min-w-0 flex-1"
          wrapperClassName="w-full"
          placeholder="인증번호 6자리"
          aria-label="인증번호"
          type="text"
          inputMode="numeric"
          autoComplete="one-time-code"
          maxLength={6}
          value={otp}
          onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
          endAddon={<VerificationCountdown resetKey={timerKey} />}
          helperText="인증번호가 오지 않으면 스팸함을 확인해 주세요."
        />
        <Button
          variant="primary"
          shape="rect"
          size="md"
          className="h-12 shrink-0 px-5"
          disabled={!canConfirm}
          onClick={() => setVerified(true)}
        >
          확인
        </Button>
      </div>
    </div>
  );
}

function sanitizeEmailLocal(raw: string): string {
  return raw.replace(/@/g, '').replace(/\s+/g, '');
}

function sanitizeDomain(raw: string): string {
  return raw.replace(/@/g, '').replace(/\s+/g, '');
}

/** 가이드용 이메일 아이디 + 도메인 데모 */
function EmailWithDomainField() {
  const [local, setLocal] = useState('');
  const [domain, setDomain] = useState('');

  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <EmailAddressSplitRow>
        <EmailLocalPart
          type="email"
          inputMode="email"
          autoComplete="username"
          placeholder="아이디"
          aria-label="이메일 아이디"
          value={local}
          onChange={(e) => setLocal(sanitizeEmailLocal(e.target.value))}
        />
        <EmailDomainSelect value={domain} onChange={(v) => setDomain(sanitizeDomain(v))} />
      </EmailAddressSplitRow>
    </div>
  );
}

export default function InputGuidePage() {
  const [realName, setRealName] = useState('');
  const realNameReqs = [
    { id: 'len', label: '2~5자 이내', met: realName.length >= 2 && realName.length <= 5 },
    { id: 'ko2', label: '한글만 입력 가능',  met: realName.length === 0 || /^[가-힣]+$/.test(realName)},
  ];

  const [uploadFile, setUploadFile] = useState<File | null>(null);
  const [pwdDemo, setPwdDemo] = useState('');
  const pwdReqs = [
    { id: 'len', label: '숫자 8자 이상', met: pwdDemo.replace(/\D/g, '').length >= 8 },
    { id: 'alnum', label: '영문/숫자 조합 가능', met: /[a-zA-Z]/.test(pwdDemo) && /\d/.test(pwdDemo) },
    { id: 'special', label: '특수문자 포함 가능', met: /[^a-zA-Z0-9\s]/.test(pwdDemo) },
  ];

  return (
    <div>
      <GuideHeader
        title="Input"
        description="DOM 순서는 label → input → validation → helperText 입니다."
        badge="Stable"
        tags={['Form', 'Validation', 'Text Field']}
      >
        <div
          className="mt-5 rounded-xl overflow-hidden border"
          style={{ borderColor: 'var(--bg500)', backgroundColor: 'var(--bg900)' }}
        >
          <div
            className="px-4 py-2 border-b text-[11px] font-semibold uppercase tracking-wider"
            style={{
              borderColor: 'var(--bg700)',
              color: 'var(--bg400)',
              backgroundColor: 'var(--bg800)',
            }}
          >
            Import
          </div>
          <pre className="px-5 py-3 text-[13px]" style={{ color: 'var(--bg100)' }}>
            <code>
              {`import Input, { InputFileUpload, Validation, InputHelperText } from '@/app/design/components/Input';
                import Button from '@/app/design/components/Button';
                import {  EmailAddressSplitRow,  EmailDomainSelect,  EmailLocalPart  } from '@/app/design/components/EmailAddressFields';
                // VerificationIdentityForm · EmailWithDomainField — 가이드 페이지 내부 데모 컴포넌트`}
            </code>
          </pre>
        </div>
      </GuideHeader>

      <div className="h-px mb-10" style={{ backgroundColor: 'var(--bg600)' }} />

      <GuideSection
        title="Default"
        description="기본 텍스트 필드입니다. 포커스 시 보라 테두리·링이 적용됩니다."
        preview={
          <div className="w-full max-w-xs">
            <Input placeholder="플레이스홀더" aria-label="데모" />
          </div>
        }
        code={`'use client';

        import Input from '@/app/design/components/Input';

        export default function Example() {
          return (
            <div className="w-full max-w-xs">
              <Input placeholder="플레이스홀더" aria-label="이메일" />
            </div>
          );
        }`}
      />

      <GuideSection
        title="아이디 ID"
        preview={
          <div className="w-full max-w-sm">
            <Input
              label="이름"
              placeholder="이름"
              value={realName}
              onChange={(e) => setRealName(e.target.value)}
              autoComplete="name"
              requirements={realNameReqs}
              helperText="가입 후 이름 변경이 불가능합니다. 정확한 실명을 입력해주세요."
            />
          </div>
        }
        code={`'use client';

          import { useState } from 'react';
          import Input from '@/app/design/components/Input';

          export default function Example() {
            const [id, setId] = useState('');
            const requirements = [
              { id: 'len', label: '2~5자 이내', met: id.length >= 2 && id.length <= 5 },
              { id: 'ko2', label: '한글만 입력 가능', met: id.length === 0 || /^[가-힣]+$/.test(id) },
            ];

            return (
              <div className="w-full max-w-sm">
                <Input
                  label="아이디"
                  placeholder="아이디"
                  value={id}
                  onChange={(e) => setId(e.target.value)}
                  autoComplete="name"
                  requirements={requirements}
                  helperText="가입 후 이름 변경이 불가능합니다. 정확한 실명을 입력해주세요."
                />
              </div>
            );
          }`}
      />

      <GuideSection
        title="비밀번호  password"
        preview={
          <div className="w-full max-w-sm">
            <Input
              label="비밀번호"
              placeholder="비밀번호"
              type="password"
              value={pwdDemo}
              onChange={(e) => setPwdDemo(e.target.value)}
              aria-label="비밀번호 데모"
            />
            <Validation items={pwdReqs} showInvalid={pwdDemo.length > 0} />
          </div>
        }
        code={`'use client';

        import { useState } from 'react';
        import Input, { Validation } from '@/app/design/components/Input';

        export default function Example() {
          const [pwd, setPwd] = useState('');
          const requirements = [
            { id: 'len', label: '숫자 8자 이상', met: pwd.replace(/\\D/g, '').length >= 8 },
            { id: 'alnum', label: '영문/숫자 조합 가능', met: /[a-zA-Z]/.test(pwd) && /\\d/.test(pwd) },
            { id: 'special', label: '특수문자 포함 가능', met: /[^a-zA-Z0-9\\s]/.test(pwd) },
          ];

          return (
            <div className="w-full max-w-sm">
              <Input
                placeholder="비밀번호"
                type="password"
                value={pwd}
                onChange={(e) => setPwd(e.target.value)}
                aria-label="비밀번호"
              />
              <Validation items={requirements} showInvalid={pwd.length > 0} />
            </div>
          );
        }`}
      />

      <GuideSection
        title="휴대전화 인증  Verification"
        description="본인인증 플로우 데모입니다. 휴대전화 8자리를 채운 뒤 인증을 누르면 5분 타이머가 시작되고, 인증번호 6자리 입력 후 확인을 누르면 인증 완료 배너가 표시됩니다."
        previewClassName="items-start justify-center"
        preview={
          <div className="w-full max-w-sm">
            <VerificationIdentityForm />
          </div>
        }
        code={`'use client';

        import Button from '@/app/design/components/Button';
        import Input from '@/app/design/components/Input';
        import { useEffect, useState } from 'react';

        // VerificationIdentityForm — InputGuide.tsx 데모와 동일한 플로우를 페이지에 복사해 사용하세요.

        export default function Example() {
          return <VerificationIdentityForm />;
        }`}
      />

      <GuideSection
        title="이메일 Email"
        description="EmailAddressSplitRow + EmailLocalPart + EmailDomainSelect 조합입니다. 전체는 max-w-sm 권장."
        previewClassName="items-start justify-center"
        previewOverflowVisible
        preview={
          <div className="w-full max-w-sm">
            <EmailWithDomainField />
          </div>
        }
        code={`'use client';

        import { useState } from 'react';
        import {
          EmailAddressSplitRow,
          EmailDomainSelect,
          EmailLocalPart,
        } from '@/app/design/components/EmailAddressFields';

        function sanitizeEmailLocal(raw: string) {
          return raw.replace(/@/g, '').replace(/\\s+/g, '');
        }
        function sanitizeDomain(raw: string) {
          return raw.replace(/@/g, '').replace(/\\s+/g, '');
        }

        export default function Example() {
          const [local, setLocal] = useState('');
          const [domain, setDomain] = useState('');

          return (
            <div className="flex w-full max-w-sm flex-col gap-3">
              <EmailAddressSplitRow>
                <EmailLocalPart
                  type="email"
                  inputMode="email"
                  autoComplete="username"
                  placeholder="아이디"
                  aria-label="이메일 아이디"
                  value={local}
                  onChange={(e) => setLocal(sanitizeEmailLocal(e.target.value))}
                />
                <EmailDomainSelect value={domain} onChange={(v) => setDomain(sanitizeDomain(v))} />
              </EmailAddressSplitRow>
            </div>
          );
        }`}
      />

      <GuideSection
        title="파일 업로드  File upload"
        description="비어 있을 때: 클릭으로 파일 선택. 선택 후: 라벤더 배경에 파일명, 제거는 cancel 아이콘입니다."
        preview={
          <div className="flex w-full max-w-sm flex-col gap-6">
            <InputFileUpload
              placeholder="단체 개설 파일 업로드"
              value={uploadFile}
              onChange={setUploadFile}
              accept="image/jpeg,image/png,.pdf"
            />
            <p className="text-xs leading-relaxed" style={{ color: 'var(--bg400)' }}>
              미리보기에서 파일을 고르면 선택 상태로 바뀝니다. cancel로 다시 비웁니다.
            </p>
          </div>
        }
        code={`'use client';

        import { useState } from 'react';
        import { InputFileUpload } from '@/app/design/components/Input';

        export default function Example() {
          const [file, setFile] = useState<File | null>(null);

          return (
            <InputFileUpload
              placeholder="단체 개설 파일 업로드"
              value={file}
              onChange={setFile}
              accept="image/jpeg,image/png,.pdf"
            />
          );
        }`}
      />

      <section className="mb-12">
        <h3 className="text-[15px] font-semibold tracking-tight mb-4" style={{ color: 'var(--wh100)' }}>
          API Reference
        </h3>
        <div className="rounded-xl border overflow-hidden" style={{ borderColor: 'var(--bg500)' }}>
          <table className="w-full text-sm">
            <thead>
              <tr style={{ backgroundColor: 'var(--bg800)', borderBottom: '1px solid var(--bg500)' }}>
                {['Prop', 'Type', 'Default', 'Description'].map((h) => (
                  <th
                    key={h}
                    className="text-left px-4 py-3 text-[11px] font-semibold uppercase tracking-wider"
                    style={{ color: 'var(--bg300)' }}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody style={{ backgroundColor: 'var(--bg900)' }}>
              {[
                { prop: 'label', type: 'ReactNode', def: '—', desc: '필드 위 고정 라벨' },
                { prop: 'tone', type: "'default' | 'done'", def: "'default'", desc: 'default: 다크 필드, done: 라벤더 완료 톤' },
                { prop: 'requirements', type: 'ValidationItem[]', def: '—', desc: '조건 목록' },
                { prop: 'helperText', type: 'ReactNode', def: '—', desc: 'validation 아래 헬퍼' },
              ].map((row) => (
                <tr key={row.prop} className="border-b last:border-0" style={{ borderColor: 'var(--bg700)' }}>
                  <td className="px-4 py-3 text-[13px]" style={{ color: 'var(--primary)' }}>
                    {row.prop}
                  </td>
                  <td className="px-4 py-3 text-[12px]" style={{ color: 'var(--info)' }}>
                    {row.type}
                  </td>
                  <td className="px-4 py-3 text-[13px]" style={{ color: 'var(--bg200)' }}>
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
    </div>
  );
}
