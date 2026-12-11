'use client';

import { LoginForm, LoginPage, LoginButton } from './components/Login';
import { Gnb } from './components/Gnb';
import { GuideHeader } from './GuideHeader';
import { GuideSection } from './GuideSectionComponent';

const CODE_IMPORT = `import { LoginModal, LoginPage, LoginForm, LoginButton } from '@/app/design/components/Login';
import { Gnb } from '@/app/design/components/Gnb';`;

const CODE_GNB = `{/* GNB 내장 — PC 모달 / Mobile 전체 화면 자동 연결 */}
<Gnb loggedIn={false} compact />
<Gnb mobile loggedIn={false} />`;

const CODE_BUTTON = `import { LoginButton } from '@/app/design/components/Login';

<LoginButton onClick={() => setLoginOpen(true)} />`;

const CODE_MODAL = `// PC — 모달: 회원가입 클릭 시 SignUpFlow (max-width 440px)
const [open, setOpen] = useState(false);

<button onClick={() => setOpen(true)}>로그인</button>
<LoginModal open={open} onClose={() => setOpen(false)} />`;

const CODE_PAGE = `// Mobile — 전체 화면: 회원가입 → SignUpFlow (양옆 20px)
<LoginPage onBack={() => router.back()} />`;

const CODE_FORM = `// 폼만 단독 사용 (커스텀 컨테이너 안에)
<LoginForm mobile={false} />`;

const API_ROWS = [
  { comp: 'LoginButton', prop: 'onClick', type: '() => void', def: '—', desc: 'GNB 우측 로그인 pill 클릭' },
  { comp: 'LoginModal', prop: 'open',    type: 'boolean',    def: 'true',    desc: '모달 열림 여부' },
  { comp: 'LoginModal', prop: 'onClose', type: '() => void', def: '—',       desc: '닫기 콜백 (X 버튼 / 오버레이 클릭)' },
  { comp: 'LoginModal', prop: 'onLoginSuccess', type: '() => void', def: '—', desc: '로그인 완료 콜백' },
  { comp: 'LoginPage',  prop: 'onBack',  type: '() => void', def: '—',       desc: '뒤로가기 콜백 (← 버튼)' },
  { comp: 'LoginPage',  prop: 'onLoginSuccess', type: '() => void', def: '—', desc: '로그인 완료 콜백' },
  { comp: 'LoginForm',  prop: 'mobile',  type: 'boolean',    def: 'false',   desc: '모바일 레이아웃 (패딩 조정)' },
  { comp: 'LoginForm',  prop: 'onLoginSuccess', type: '() => void', def: '—', desc: '로그인 버튼 클릭 시' },
];

export default function LoginGuide() {
  return (
    <div>
      <GuideHeader
        title="Login"
        description="PC 모달(LoginModal)과 모바일 전체 화면(LoginPage)을 제공합니다. 하단 「회원가입」 클릭 시 SignUpFlow로 전환됩니다 (PC max-width 440px · Mobile px 20px)."
        badge="Stable"
        tags={['Auth', 'Modal', 'Responsive']}
      >
        <div className="mt-5 overflow-hidden rounded-xl border"
          style={{ borderColor: 'var(--bg500)', background: 'var(--bg900)' }}>
          <div className="border-b px-4 py-2 text-[11px] font-semibold uppercase tracking-wider"
            style={{ borderColor: 'var(--bg700)', color: 'var(--bg400)', background: 'var(--bg800)' }}>Import</div>
          <pre className="px-5 py-3 text-[13px]" style={{ color: 'var(--bg100)' }}>
            <code>{CODE_IMPORT}</code>
          </pre>
        </div>
      </GuideHeader>

      <div className="mb-10 h-px" style={{ background: 'var(--bg600)' }} />

      <GuideSection
        title="GNB Login Button"
        description="비로그인 상태 GNB 우측 pill. Gnb 컴포넌트에 loggedIn={false} 로 PC 모달·Mobile 페이지가 자동 연결됩니다."
        preview={
          <div className="flex justify-center py-4" style={{ background: '#191919' }}>
            <LoginButton />
          </div>
        }
        code={CODE_BUTTON}
      />

      <GuideSection
        title="GNB 연동"
        description="Gnb가 LoginButton / LoginModal / LoginPage 를 내부에서 사용합니다. 로그인 후 프로필 칩(김상은)으로 전환됩니다."
        preview={
          <div className="w-full" style={{ background: '#191919' }}>
            <Gnb compact loggedIn={false} userName="김상은" />
          </div>
        }
        code={CODE_GNB}
        previewClassName="p-0 block"
        tabBarBackground="var(--bg800)"
      />

      {/* PC Modal */}
      <GuideSection
        title="PC — 모달 (LoginModal)"
        description="페이지 위에 오버레이로 표시되는 로그인 모달입니다. 배경 클릭 또는 X 버튼으로 닫힙니다. 실제화면 예시 버튼(사이드바 모니터 아이콘)으로 전체화면 프리뷰를 확인하세요."
        preview={
          /* 카드만 표시 — fixed 오버레이 없이 relative 컨테이너로 */
          <div className="relative overflow-hidden rounded-xl" style={{ background: 'var(--bg700)' }}>
            {/* Background skeleton */}
            <div className="absolute inset-0 flex flex-col gap-[10px] px-[28px] py-[20px]">
              {[70, 50, 80, 45, 65, 55].map((w, i) => (
                <div key={i} className="h-[10px] rounded-full" style={{ width: `${w}%`, background: 'var(--bg600)' }} />
              ))}
            </div>
            {/* Dim */}
            <div className="absolute inset-0" style={{ background: 'rgba(0,0,0,0.52)', backdropFilter: 'blur(3px)' }} />
            {/* Modal card */}
            <div className="relative flex justify-center py-8">
              <div className="w-full overflow-hidden rounded-2xl"
                style={{ maxWidth: 340, background: 'var(--bg800)', border: '1px solid var(--wh10)', boxShadow: '0 24px 60px rgba(0,0,0,0.6)' }}>
                <LoginForm />
              </div>
            </div>
          </div>
        }
        code={CODE_MODAL}
      />

      {/* Mobile Page */}
      <GuideSection
        title="Mobile — 전체 화면 (LoginPage)"
        description="모바일에서 전체 화면을 차지하는 로그인 페이지입니다. 상단에 뒤로가기 버튼이 있습니다."
        preview={
          <div className="flex justify-center py-4">
            {/* Phone bezel */}
            <div className="relative overflow-hidden rounded-[36px] border-[8px]"
              style={{ width: 280, height: 520, borderColor: '#1c1c1e', boxShadow: '0 0 0 1.5px #333, 0 20px 60px rgba(0,0,0,0.55)' }}>
              {/* Status bar stub */}
              <div className="flex items-center justify-between px-[18px] py-[8px] text-[9px] font-semibold"
                style={{ background: 'rgba(17,17,17,0.95)', color: 'rgba(255,255,255,0.8)' }}>
                <span>9:41</span>
                <span>●●●</span>
              </div>
              {/* Scaled login page */}
              <div style={{ background: 'var(--bg)', height: 'calc(100% - 30px)', overflowY: 'auto' }}>
                <LoginPage />
              </div>
            </div>
          </div>
        }
        code={CODE_PAGE}
      />

      {/* API */}
      <section className="mb-12">
        <h3 className="mb-4 text-[15px] font-semibold tracking-tight" style={{ color: 'var(--wh100)' }}>
          API Reference
        </h3>
        <div className="overflow-hidden rounded-xl border" style={{ borderColor: 'var(--bg500)' }}>
          <table className="w-full text-sm">
            <thead>
              <tr style={{ background: 'var(--bg800)', borderBottom: '1px solid var(--bg500)' }}>
                {['Component', 'Prop', 'Type', 'Default', 'Description'].map(h => (
                  <th key={h} className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider"
                    style={{ color: 'var(--bg300)' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody style={{ background: 'var(--bg900)' }}>
              {API_ROWS.map(({ comp, prop, type, def, desc }) => (
                <tr key={`${comp}-${prop}`} className="border-b last:border-0" style={{ borderColor: 'var(--bg700)' }}>
                  <td className="px-4 py-3 font-mono text-[12px]" style={{ color: 'var(--wh50)' }}>{comp}</td>
                  <td className="px-4 py-3 font-mono text-[13px]" style={{ color: 'var(--primary)' }}>{prop}</td>
                  <td className="px-4 py-3 font-mono text-[12px]" style={{ color: 'var(--info)' }}>{type}</td>
                  <td className="px-4 py-3 font-mono text-[12px]" style={{ color: 'var(--bg300)' }}>{def}</td>
                  <td className="px-4 py-3 text-[13px]" style={{ color: 'var(--bg100)' }}>{desc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
