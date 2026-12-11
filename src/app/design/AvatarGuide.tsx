'use client';

import { Star } from 'lucide-react';
import {
  Avatar, AvatarImage, AvatarFallback, AvatarBadge,
  AvatarGroup, AvatarGroupCount,
} from './components/Avatar';
import { GuideHeader } from './GuideHeader';
import { GuideSection } from './GuideSectionComponent';

// ─── Avatar image paths ───────────────────────────────────────────────────────
const AVATARS = [
  '/qupid-ai/avatar/avatar01.svg',
  '/qupid-ai/avatar/avatar02.svg',
  '/qupid-ai/avatar/avatar03.svg',
  '/qupid-ai/avatar/avatar04.svg',
  '/qupid-ai/avatar/avatar05.png',
  '/qupid-ai/avatar/avatar06.png',
  '/qupid-ai/avatar/avatar07.png',
  '/qupid-ai/avatar/avatar08.png',
  '/qupid-ai/avatar/avatar09.png',
  '/qupid-ai/avatar/avatar10.png',
  '/qupid-ai/avatar/avatar11.png',
];

// Varied (non-sequential) order for examples
const PICK = [4, 9, 1, 6, 10, 2, 7, 0, 5, 8, 3];

function av(slot: number) { return AVATARS[PICK[slot % PICK.length]]; }
function fb(slot: number) { return `0${(slot % 9) + 1}`.slice(-2); }

// ─── Code snippets ────────────────────────────────────────────────────────────

const CODE_IMPORT = `import {
  Avatar, AvatarImage, AvatarFallback, AvatarBadge,
  AvatarGroup, AvatarGroupCount,
} from '@/app/design/components/Avatar';`;

const CODE_BASIC = `{/* 이미지 Avatar — 로드 실패 시 이니셜 표시 */}
<Avatar>
  <AvatarImage src="/qupid-ai/avatar/avatar01.svg" alt="User" />
  <AvatarFallback>01</AvatarFallback>
</Avatar>

{/* 이니셜 전용 (이미지 없음) */}
<Avatar color="var(--primary)">
  <AvatarFallback>JS</AvatarFallback>
</Avatar>`;

const CODE_BADGE = `{/* 온라인 뱃지 (기본 초록) */}
<Avatar>
  <AvatarImage src="/qupid-ai/avatar/avatar06.png" alt="User" />
  <AvatarFallback>06</AvatarFallback>
  <AvatarBadge />
</Avatar>

{/* 바쁨 뱃지 */}
<Avatar>
  <AvatarImage src="/qupid-ai/avatar/avatar07.png" alt="User" />
  <AvatarFallback>07</AvatarFallback>
  <AvatarBadge className="bg-[var(--warning)]" />
</Avatar>

{/* 오프라인 뱃지 */}
<Avatar>
  <AvatarImage src="/qupid-ai/avatar/avatar08.png" alt="User" />
  <AvatarFallback>08</AvatarFallback>
  <AvatarBadge className="bg-[var(--bg400)]" />
</Avatar>`;

const CODE_BADGE_ICON = `{/* 아이콘 배지 — p-[1px] 로 여백 조정 */}
<Avatar>
  <AvatarImage src="/qupid-ai/avatar/avatar04.svg" alt="User" />
  <AvatarFallback>04</AvatarFallback>
  <AvatarBadge className="!bg-[var(--primary)] p-[1px]">
    <Star size={5} fill="white" strokeWidth={0} />
  </AvatarBadge>
</Avatar>`;

const CODE_GROUP = `<AvatarGroup>
  <Avatar>
    <AvatarImage src="/qupid-ai/avatar/avatar01.svg" alt="User 1" />
    <AvatarFallback>01</AvatarFallback>
  </Avatar>
  <Avatar>
    <AvatarImage src="/qupid-ai/avatar/avatar05.png" alt="User 2" />
    <AvatarFallback>05</AvatarFallback>
  </Avatar>
  <Avatar>
    <AvatarImage src="/qupid-ai/avatar/avatar08.png" alt="User 3" />
    <AvatarFallback>08</AvatarFallback>
  </Avatar>
</AvatarGroup>`;

const CODE_GROUP_COUNT = `<AvatarGroup>
  <Avatar>
    <AvatarImage src="/qupid-ai/avatar/avatar02.svg" alt="User 1" />
    <AvatarFallback>02</AvatarFallback>
  </Avatar>
  <Avatar>
    <AvatarImage src="/qupid-ai/avatar/avatar06.png" alt="User 2" />
    <AvatarFallback>06</AvatarFallback>
  </Avatar>
  <Avatar>
    <AvatarImage src="/qupid-ai/avatar/avatar09.png" alt="User 3" />
    <AvatarFallback>09</AvatarFallback>
  </Avatar>
  <AvatarGroupCount count={12} />
</AvatarGroup>`;

const CODE_SIZES = `{/* sm — 28px */}
<Avatar size="sm">
  <AvatarImage src="/qupid-ai/avatar/avatar03.svg" alt="User" />
  <AvatarFallback>03</AvatarFallback>
</Avatar>

{/* default — 36px */}
<Avatar>
  <AvatarImage src="/qupid-ai/avatar/avatar03.svg" alt="User" />
  <AvatarFallback>03</AvatarFallback>
</Avatar>

{/* lg — 48px */}
<Avatar size="lg">
  <AvatarImage src="/qupid-ai/avatar/avatar03.svg" alt="User" />
  <AvatarFallback>03</AvatarFallback>
</Avatar>`;

// ─── Spec & API ───────────────────────────────────────────────────────────────

const SPEC_ROWS = [
  { property: 'Avatar — sm', value: '28 × 28px', note: 'text 11px, badge 7px' },
  { property: 'Avatar — default', value: '36 × 36px', note: 'text 13px, badge 10px' },
  { property: 'Avatar — lg', value: '48 × 48px', note: 'text 16px, badge 12px' },
  { property: 'Shape', value: 'border-radius: 9999px', note: '완전한 원형 (overflow-hidden)' },
  { property: 'Fallback bg', value: 'var(--bg600)', note: 'color prop으로 오버라이드 가능' },
  { property: 'Fallback text', value: 'var(--wh90) · font-semibold · uppercase', note: 'initials 권장 (CN, JS)' },
  { property: 'Badge', value: 'absolute bottom-0 right-0', note: 'border-2 var(--bg)로 시각적 분리' },
  { property: 'Badge default bg', value: 'var(--success)', note: 'className으로 warning·info 등 변경' },
  { property: 'Group overlap', value: '-ml-[10px]', note: 'box-shadow 0 0 0 2px var(--bg) 링 자동 적용' },
  { property: 'GroupCount bg', value: 'var(--bg500)', note: 'box-shadow 링 동일 적용' },
];

const API_ROWS = [
  { comp: 'Avatar', prop: 'size', type: '"sm" | "default" | "lg"', def: '"default"', desc: '28 / 36 / 48px' },
  { comp: 'Avatar', prop: 'color', type: 'string', def: '"var(--bg600)"', desc: '원형 배경색 (이미지 로드 전·SVG 투명 배경에 표시)' },
  { comp: 'AvatarImage', prop: 'src', type: 'string', def: '-', desc: '이미지 URL. 로드 실패 시 Fallback 자동 표시' },
  { comp: 'AvatarImage', prop: 'alt', type: 'string', def: '""', desc: '스크린리더용 대체 텍스트' },
  { comp: 'AvatarFallback', prop: 'className', type: 'string', def: '-', desc: '텍스트 색상·폰트 커스터마이즈' },
  { comp: 'AvatarBadge', prop: 'className', type: 'string', def: '-', desc: 'bg-[...] 로 배지 색상 변경' },
  { comp: 'AvatarBadge', prop: 'children', type: 'ReactNode', def: '-', desc: '아이콘 삽입 시 — p-[1px] 권장' },
  { comp: 'AvatarGroup', prop: 'className', type: 'string', def: '-', desc: 'flex 그룹 컨테이너 클래스' },
  { comp: 'AvatarGroupCount', prop: 'count', type: 'number', def: '-', desc: '+N 숫자. children 전달 시 숫자 대신 렌더링' },
];

// ─── Guide page ───────────────────────────────────────────────────────────────

export default function AvatarGuide() {
  return (
    <div>
      {/* ── Header ── */}
      <GuideHeader
        title="Avatar"
        description="사용자를 시각적으로 표현하는 원형 이미지 컴포넌트입니다. 이미지 로드 실패 시 이니셜(Fallback)이 표시되며, Badge · Group 조합으로 다양한 상태와 멀티 사용자 UI를 구성할 수 있습니다."
        badge="Stable"
        tags={['Identity', 'Media', 'Group']}
      >
        {/* Composition tree */}
        <div
          className="mt-5 rounded-xl border p-4 font-mono text-[12px] leading-6"
          style={{ borderColor: 'var(--bg500)', background: 'var(--bg900)', color: 'var(--bg200)' }}
        >
          <p style={{ color: 'var(--primary)' }}>Avatar</p>
          <p className="ml-4">├── AvatarImage</p>
          <p className="ml-4">├── AvatarFallback</p>
          <p className="ml-4">└── AvatarBadge</p>
          <p className="mt-2" style={{ color: 'var(--primary)' }}>AvatarGroup</p>
          <p className="ml-4">├── Avatar …</p>
          <p className="ml-4">└── AvatarGroupCount</p>
        </div>

        {/* Import */}
        <div
          className="mt-5 overflow-hidden rounded-xl border"
          style={{ borderColor: 'var(--bg500)', background: 'var(--bg900)' }}
        >
          <div
            className="border-b px-4 py-2 text-[11px] font-semibold uppercase tracking-wider"
            style={{ borderColor: 'var(--bg700)', color: 'var(--bg400)', background: 'var(--bg800)' }}
          >
            Import
          </div>
          <pre className="px-5 py-3 text-[13px]" style={{ color: 'var(--bg100)' }}>
            <code>{CODE_IMPORT}</code>
          </pre>
        </div>
      </GuideHeader>

      <div className="mb-10 h-px" style={{ background: 'var(--bg600)' }} />

      {/* ── All avatar samples ── */}
      <section className="mb-12">
        <h3 className="mb-1 text-[15px] font-semibold tracking-tight" style={{ color: 'var(--wh100)' }}>
          Available Samples
        </h3>
        <p className="mb-4 text-sm leading-6" style={{ color: 'var(--bg200)' }}>
          <code className="rounded px-1.5 py-0.5 text-[12px]" style={{ background: 'var(--bg700)', color: 'var(--info)' }}>
            public/avatar/
          </code>
          &nbsp;폴더의 전체 아바타 이미지입니다.
        </p>
        <div
          className="rounded-xl border p-6"
          style={{ borderColor: 'var(--bg500)', background: 'var(--bg800)' }}
        >
          <div className="flex flex-wrap gap-5">
            {AVATARS.map((src, i) => {
              const name = src.split('/').pop()!.replace(/\.(svg|png)$/, '');
              return (
                <div key={src} className="flex flex-col items-center gap-[8px]">
                  <Avatar size="lg">
                    <AvatarImage src={src} alt={name} />
                    <AvatarFallback>{String(i + 1).padStart(2, '0')}</AvatarFallback>
                  </Avatar>
                  <span className="text-[10px] font-mono" style={{ color: 'var(--bg300)' }}>
                    {name}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Basic ── */}
      <GuideSection
        title="Basic"
        description="AvatarImage + AvatarFallback 조합. 이미지 로드 성공 시 Fallback은 자동으로 숨겨집니다."
        preview={
          <div className="flex items-center gap-5">
            {[0, 1, 2, 3, 4].map((slot) => (
              <Avatar key={slot}>
                <AvatarImage src={av(slot)} alt={`avatar ${slot + 1}`} />
                <AvatarFallback>{fb(slot)}</AvatarFallback>
              </Avatar>
            ))}
          </div>
        }
        code={CODE_BASIC}
      />

      {/* ── Badge ── */}
      <GuideSection
        title="Badge"
        description="AvatarBadge로 온라인 · 자리비움 · 오프라인 상태를 표시합니다. className으로 배지 색상을 변경합니다."
        preview={
          <div className="flex items-center gap-8">
            {(
              [
                { slot: 5, label: 'Online', cls: '' },
                { slot: 6, label: 'Busy', cls: 'bg-[var(--warning)]' },
                { slot: 7, label: 'Offline', cls: 'bg-[var(--bg400)]' },
                { slot: 8, label: 'Info', cls: 'bg-[var(--info)]' },
              ] as const
            ).map(({ slot, label, cls }) => (
              <div key={label} className="flex flex-col items-center gap-2">
                <Avatar>
                  <AvatarImage src={av(slot)} alt={label} />
                  <AvatarFallback>{fb(slot)}</AvatarFallback>
                  <AvatarBadge className={cls} />
                </Avatar>
                <span className="text-[10px]" style={{ color: 'var(--bg300)' }}>{label}</span>
              </div>
            ))}
          </div>
        }
        code={CODE_BADGE}
      />

      {/* ── Badge with Icon ── */}
      <GuideSection
        title="Badge with Icon"
        description="AvatarBadge children에 아이콘을 넣어 등급·역할 등을 표시합니다. p-[1px] className으로 패딩을 조절하세요."
        preview={
          <div className="flex items-center gap-6">
            <div className="flex flex-col items-center gap-2">
              <Avatar>
                <AvatarImage src={av(9)} alt="VIP" />
                <AvatarFallback>{fb(9)}</AvatarFallback>
                <AvatarBadge className="!bg-[var(--primary)] p-[1px]">
                  <Star size={5} fill="white" strokeWidth={0} />
                </AvatarBadge>
              </Avatar>
              <span className="text-[10px]" style={{ color: 'var(--bg300)' }}>VIP</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Avatar size="lg">
                <AvatarImage src={av(10)} alt="Admin" />
                <AvatarFallback>{fb(10)}</AvatarFallback>
                <AvatarBadge className="!bg-[var(--primary)] p-[2px]">
                  <Star size={7} fill="white" strokeWidth={0} />
                </AvatarBadge>
              </Avatar>
              <span className="text-[10px]" style={{ color: 'var(--bg300)' }}>Admin · lg</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Avatar size="sm">
                <AvatarImage src={av(3)} alt="New" />
                <AvatarFallback>{fb(3)}</AvatarFallback>
                <AvatarBadge className="!bg-[var(--info)]" />
              </Avatar>
              <span className="text-[10px]" style={{ color: 'var(--bg300)' }}>New · sm</span>
            </div>
          </div>
        }
        code={CODE_BADGE_ICON}
      />

      {/* ── Avatar Group ── */}
      <GuideSection
        title="Avatar Group"
        description="AvatarGroup 내부 아바타가 −10px 겹쳐 쌓입니다. ring 그림자가 자동 적용되어 시각적 분리를 유지합니다."
        preview={
          <div className="flex flex-col items-center gap-7">
            {/* 기본 그룹 */}
            <AvatarGroup>
              {[0, 2, 5, 8, 10].map((slot) => (
                <Avatar key={slot}>
                  <AvatarImage src={av(slot)} alt={`user${slot}`} />
                  <AvatarFallback>{fb(slot)}</AvatarFallback>
                </Avatar>
              ))}
            </AvatarGroup>
            {/* 뱃지 포함 그룹 */}
            <AvatarGroup>
              {(
                [
                  { slot: 1, badgeCls: '' },
                  { slot: 4, badgeCls: 'bg-[var(--warning)]' },
                  { slot: 7, badgeCls: 'bg-[var(--bg400)]' },
                ] as const
              ).map(({ slot, badgeCls }) => (
                <Avatar key={slot}>
                  <AvatarImage src={av(slot)} alt={`user${slot}`} />
                  <AvatarFallback>{fb(slot)}</AvatarFallback>
                  <AvatarBadge className={badgeCls} />
                </Avatar>
              ))}
            </AvatarGroup>
          </div>
        }
        code={CODE_GROUP}
      />

      {/* ── Group Count ── */}
      <GuideSection
        title="Avatar Group Count"
        description="AvatarGroupCount로 화면에 표시되지 않는 나머지 인원 수를 표시합니다. children으로 커스텀 콘텐츠도 가능합니다."
        preview={
          <div className="flex flex-col items-center gap-7">
            <AvatarGroup>
              {[1, 4, 6].map((slot) => (
                <Avatar key={slot}>
                  <AvatarImage src={av(slot)} alt={`user${slot}`} />
                  <AvatarFallback>{fb(slot)}</AvatarFallback>
                </Avatar>
              ))}
              <AvatarGroupCount count={12} />
            </AvatarGroup>
            <AvatarGroup>
              {[2, 9].map((slot) => (
                <Avatar key={slot}>
                  <AvatarImage src={av(slot)} alt={`user${slot}`} />
                  <AvatarFallback>{fb(slot)}</AvatarFallback>
                </Avatar>
              ))}
              <AvatarGroupCount>
                <Star size={13} fill="var(--wh50)" stroke="none" />
              </AvatarGroupCount>
            </AvatarGroup>
          </div>
        }
        code={CODE_GROUP_COUNT}
      />

      {/* ── Sizes ── */}
      <GuideSection
        title="Sizes"
        description="size prop으로 sm(28px) · default(36px) · lg(48px) 세 가지 크기. Badge와 텍스트가 자동으로 조정됩니다."
        preview={
          <div className="flex items-end gap-8">
            {(['sm', 'default', 'lg'] as const).map((s) => (
              <div key={s} className="flex flex-col items-center gap-2">
                <Avatar size={s}>
                  <AvatarImage src={AVATARS[2]} alt="user" />
                  <AvatarFallback>03</AvatarFallback>
                  <AvatarBadge />
                </Avatar>
                <span className="text-[10px]" style={{ color: 'var(--bg300)' }}>
                  {s === 'sm' ? 'sm · 28px' : s === 'default' ? 'default · 36px' : 'lg · 48px'}
                </span>
              </div>
            ))}
            <div className="w-px h-[60px]" style={{ background: 'var(--bg500)' }} />
            {/* Group sizes */}
            {(['sm', 'default', 'lg'] as const).map((s) => {
              const dim = { sm: 28, default: 36, lg: 48 }[s];
              return (
                <div key={`g-${s}`} className="flex flex-col items-center gap-2">
                  <AvatarGroup>
                    {[3, 5].map((slot) => (
                      <Avatar key={slot} size={s}>
                        <AvatarImage src={AVATARS[slot]} alt={`user${slot}`} />
                        <AvatarFallback>{String(slot + 1).padStart(2, '0')}</AvatarFallback>
                      </Avatar>
                    ))}
                    <span
                      className="relative inline-flex shrink-0 select-none items-center justify-center rounded-full -ml-[10px]"
                      style={{
                        width: dim,
                        height: dim,
                        background: 'var(--bg500)',
                        boxShadow: '0 0 0 2px var(--bg)',
                        fontSize: s === 'sm' ? 9 : s === 'default' ? 11 : 13,
                        color: 'var(--wh60)',
                        fontWeight: 600,
                      }}
                    >
                      +3
                    </span>
                  </AvatarGroup>
                  <span className="text-[10px]" style={{ color: 'var(--bg300)' }}>Group {s}</span>
                </div>
              );
            })}
          </div>
        }
        code={CODE_SIZES}
      />

      {/* ── Spec ── */}
      <section className="mb-12">
        <h3 className="mb-1 text-[15px] font-semibold tracking-tight" style={{ color: 'var(--wh100)' }}>
          Spec
        </h3>
        <p className="mb-4 text-sm leading-6" style={{ color: 'var(--bg200)' }}>디자인 토큰 기반 사양입니다.</p>
        <div className="overflow-hidden rounded-xl border" style={{ borderColor: 'var(--bg500)' }}>
          <table className="w-full text-sm">
            <thead>
              <tr style={{ background: 'var(--bg800)', borderBottom: '1px solid var(--bg500)' }}>
                {['Property', 'Value', 'Note'].map((h) => (
                  <th key={h} className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--bg300)' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody style={{ background: 'var(--bg900)' }}>
              {SPEC_ROWS.map((row) => (
                <tr key={row.property} className="border-b last:border-0" style={{ borderColor: 'var(--bg700)' }}>
                  <td className="px-4 py-3 text-[13px]" style={{ color: 'var(--primary)' }}>{row.property}</td>
                  <td className="px-4 py-3 text-[13px] font-mono" style={{ color: 'var(--info)' }}>{row.value}</td>
                  <td className="px-4 py-3 text-[13px]" style={{ color: 'var(--bg100)' }}>{row.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* ── API Reference ── */}
      <section className="mb-12">
        <h3 className="mb-1 text-[15px] font-semibold tracking-tight" style={{ color: 'var(--wh100)' }}>
          API Reference
        </h3>
        <p className="mb-4 text-sm leading-6" style={{ color: 'var(--bg200)' }}>모든 서브 컴포넌트의 props를 나열합니다.</p>
        <div className="overflow-hidden rounded-xl border" style={{ borderColor: 'var(--bg500)' }}>
          <table className="w-full text-sm">
            <thead>
              <tr style={{ background: 'var(--bg800)', borderBottom: '1px solid var(--bg500)' }}>
                {['Component', 'Prop', 'Type', 'Default', 'Description'].map((h) => (
                  <th key={h} className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--bg300)' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody style={{ background: 'var(--bg900)' }}>
              {API_ROWS.map((row, i) => (
                <tr key={i} className="border-b last:border-0" style={{ borderColor: 'var(--bg700)' }}>
                  <td className="px-4 py-3 text-[12px] font-mono" style={{ color: 'var(--success)' }}>{row.comp}</td>
                  <td className="px-4 py-3 text-[13px]" style={{ color: 'var(--primary)' }}>{row.prop}</td>
                  <td className="px-4 py-3 text-[12px] font-mono leading-relaxed" style={{ color: 'var(--info)' }}>{row.type}</td>
                  <td className="px-4 py-3 text-[13px] font-mono" style={{ color: 'var(--bg200)' }}>{row.def}</td>
                  <td className="px-4 py-3 text-[13px]" style={{ color: 'var(--bg100)' }}>{row.desc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* ── Usage Notes ── */}
      <section className="mb-12">
        <h3 className="mb-4 text-[15px] font-semibold tracking-tight" style={{ color: 'var(--wh100)' }}>
          Usage Notes
        </h3>
        <div className="space-y-3 rounded-xl border p-5" style={{ borderColor: 'var(--bg500)', background: 'var(--bg900)' }}>
          {[
            { icon: '🖼️', text: '아바타 이미지는 public/avatar/ 폴더에서 관리됩니다. src 경로는 /qupid-ai/avatar/avatarXX.{svg|png} 형식을 사용하세요.' },
            { icon: '📐', text: 'AvatarBadge는 overflow-hidden 레이어 밖에 배치되므로 clip 없이 정확히 bottom-right에 위치합니다.' },
            { icon: '🎨', text: 'color prop은 이미지 로드 전 또는 SVG 투명 배경의 뒷배경으로 표시됩니다. 기본값 var(--bg600)이 대부분 상황에 적합합니다.' },
            { icon: '👥', text: 'AvatarGroup 내부 Avatar에는 box-shadow 링이 자동 적용됩니다. 배경이 var(--bg)가 아닌 영역에서는 링 색상이 달라 보일 수 있습니다.' },
          ].map(({ icon, text }) => (
            <div key={icon} className="flex items-start gap-3">
              <span className="shrink-0 text-[16px] leading-6">{icon}</span>
              <p className="text-[13px] leading-6" style={{ color: 'var(--bg100)' }}>{text}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
