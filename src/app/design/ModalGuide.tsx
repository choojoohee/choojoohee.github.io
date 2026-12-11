'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  X, Download, AlertTriangle, Sparkles, Link as LinkIcon,
  Copy, Check, ChevronDown, GripVertical, CheckCircle2,
  Loader2, Upload, Lock,
} from 'lucide-react';
import { Dialog } from '@/components/ui/dialog';
import { ConfirmModal } from '@/components/report/ConfirmModal';
import { PdfSaveModal } from '@/components/report/PdfSaveModal';
import { PointConfirmModal } from '@/components/report/PointConfirmModal';
import { GuideHeader } from './GuideHeader';
import { GuideSection } from './GuideSectionComponent';
import { MODAL_CATALOG, modalGuideHref } from './modalCatalog';
import { MODAL_THUMBS } from './ModalThumbs';

// ─── Shared visual helpers ─────────────────────────────────────────────────────

/** animated gradient bar — same as .gradient-bar in globals.css */
function GradBar() {
  return <div className="gradient-bar" />;
}

/** Close button stub */
function CloseBtn() {
  return (
    <div className="flex size-[32px] items-center justify-center rounded-lg"
      style={{ background: 'rgba(255,255,255,0.05)' }}>
      <X size={18} className="text-white/60" />
    </div>
  );
}

/** Primary action button stub */
function PrimaryBtn({ label }: { label: string }) {
  return (
    <div className="flex flex-1 items-center justify-center rounded-[8px] px-4 py-2.5 text-[14px] font-semibold text-white"
      style={{ background: 'var(--primary)' }}>{label}</div>
  );
}

/** Secondary close button stub */
function SecondBtn({ label }: { label: string }) {
  return (
    <div className="flex flex-1 items-center justify-center rounded-[8px] px-4 py-2.5 text-[14px] font-semibold text-white"
      style={{ background: 'var(--bg500)' }}>{label}</div>
  );
}

/** Modal-box static shell (replicates .Modal-box CSS class) */
function ModalCard({ children, className = '', wide = false }: { children: React.ReactNode; className?: string; wide?: boolean }) {
  return (
    <div className={`relative overflow-hidden ${className}`}
      style={{ background: 'linear-gradient(to bottom right,#2d2b37,#1c1b23)', border: '1px solid rgba(255,255,255,0.2)', width: '100%', maxWidth: wide ? 640 : 420 }}>
      {children}
    </div>
  );
}

/** Overlay background + centered card */
function ModalScene({ children, height = 360 }: { children: React.ReactNode; height?: number }) {
  return (
    <div className="flex items-center justify-center" style={{ background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(3px)', minHeight: height }}>
      {children}
    </div>
  );
}

/** Dialog-style card (white/10 border, rounded-2xl, dark flat) */
function DialogCard({ children, maxWidth = 400 }: { children: React.ReactNode; maxWidth?: number }) {
  return (
    <div className="relative overflow-hidden rounded-2xl" style={{ background: '#1c1b23', border: '1px solid rgba(255,255,255,0.1)', width: '100%', maxWidth }}>
      {children}
    </div>
  );
}

// ─── Section: Dialog ──────────────────────────────────────────────────────────
function DialogDemo() {
  const [open, setOpen] = useState(false);
  return (
    <div className="flex flex-col gap-4">
      {/* Static preview */}
      <div className="overflow-hidden rounded-xl">
        <ModalScene height={320}>
          <DialogCard maxWidth={380}>
            {/* Header */}
            <div className="sticky top-0 flex items-center justify-between border-b px-6 py-4"
              style={{ background: '#1c1b23', borderColor: 'rgba(255,255,255,0.1)' }}>
              <span className="text-[18px] font-semibold text-white">다이얼로그 제목</span>
              <CloseBtn />
            </div>
            {/* Body */}
            <div className="p-6">
              {[80,60,70].map((w,i) => <div key={i} className="mb-3 h-[10px] rounded-full" style={{ width:`${w}%`, background:'rgba(255,255,255,0.15)' }} />)}
              <div className="mt-4 flex gap-2">
                <SecondBtn label="취소" /><PrimaryBtn label="확인" />
              </div>
            </div>
          </DialogCard>
        </ModalScene>
      </div>
      {/* Interactive */}
      <div className="flex gap-3 flex-wrap">
        {(['sm','md','lg','xl'] as const).map(size => (
          <button key={size} type="button" onClick={() => setOpen(true)}
            className="rounded-lg px-4 py-2 text-sm font-semibold text-white transition-opacity hover:opacity-80"
            style={{ background: 'var(--primary)' }}>
            Dialog · {size}
          </button>
        ))}
      </div>
      {open && (
        <Dialog open={open} onClose={() => setOpen(false)} title="다이얼로그 예시" maxWidth="md">
          <p className="text-white/80 mb-4">Dialog 컴포넌트는 children을 자유롭게 넣을 수 있습니다.</p>
          <div className="flex gap-3">
            <button className="Modal-btn-close flex-1 py-2 rounded-[8px]" onClick={() => setOpen(false)}>취소</button>
            <button className="Modal-btn flex-1 py-2 rounded-[8px]" onClick={() => setOpen(false)}>확인</button>
          </div>
        </Dialog>
      )}
    </div>
  );
}

// ─── Section: Confirm ─────────────────────────────────────────────────────────
function ConfirmDemo() {
  const [open, setOpen] = useState(false);
  const [variant, setVariant] = useState<'default'|'point'|'strategy'>('default');

  const icons = { default: <AlertTriangle size={20} className="text-yellow-400 mr-2" />, point: <span className="mr-2 text-[18px]">🪙</span>, strategy: <div className="mr-3 size-[36px] rounded-full flex items-center justify-center" style={{ background: 'var(--primary)' }}><Sparkles size={16} className="text-white" /></div> };
  const titles = { default: '정말 삭제할까요?', point: '정시 Pick 분석', strategy: 'AI 전략 설계' };
  const msgs = { default: '삭제된 데이터는 복구할 수 없습니다.', point: '포인트를 사용하여 분석합니다.', strategy: 'AI가 최적의 전략을 설계합니다.' };

  return (
    <div className="flex flex-col gap-4">
      {/* 3 variant static previews */}
      <div className="grid grid-cols-3 gap-3">
        {(['default','point','strategy'] as const).map(v => (
          <div key={v} className="overflow-hidden rounded-xl">
            <ModalScene height={260}>
              <ModalCard>
                <GradBar />
                <div className="border-b px-5 py-4" style={{ borderColor: 'rgba(255,255,255,0.1)' }}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center text-[14px] font-bold text-white">{icons[v]}{titles[v]}</div>
                    <CloseBtn />
                  </div>
                  {v === 'point' && (
                    <div className="mt-3 flex items-center justify-between rounded-xl p-3" style={{ background: 'rgba(0,0,0,0.25)', border:'1px solid rgba(255,255,255,0.1)' }}>
                      <div><p className="text-[9px] text-white/50">보유</p><p className="text-[14px] font-bold text-white/80">3,200</p></div>
                      <div className="text-right"><p className="text-[9px] text-white/50">차감</p><p className="text-[18px] font-bold" style={{ color:'var(--primary)' }}>500</p></div>
                    </div>
                  )}
                </div>
                <div className="px-5 py-4">
                  <div className="mb-3 text-[12px] text-white/70">{msgs[v]}</div>
                  <div className="flex gap-2"><SecondBtn label="취소" /><PrimaryBtn label="확인" /></div>
                </div>
              </ModalCard>
            </ModalScene>
          </div>
        ))}
      </div>
      {/* Interactive */}
      <div className="flex gap-3 flex-wrap">
        {(['default','point','strategy'] as const).map(v => (
          <button key={v} type="button" onClick={() => { setVariant(v); setOpen(true); }}
            className="rounded-lg px-4 py-2 text-sm font-semibold text-white transition-opacity hover:opacity-80"
            style={{ background: 'var(--primary)' }}>
            Open · {v}
          </button>
        ))}
      </div>
      {open && (
        <ConfirmModal
          title={titles[variant]}
          message={msgs[variant]}
          variant={variant}
          points={3200} requiredPoints={500}
          confirmText="확인" cancelText="취소"
          onConfirm={() => setOpen(false)} onCancel={() => setOpen(false)}
        />
      )}
    </div>
  );
}

// ─── Section: PDF Save ────────────────────────────────────────────────────────
function PdfSaveDemo() {
  const [open, setOpen] = useState(false);
  const items = [
    { label: '메인리포트', desc: 'AI 분석 결과 및 추천 라인업' },
    { label: '전체 라인업', desc: '모든 추천 대학 목록' },
    { label: '전략 설계', desc: 'AI 전략 코멘터리 및 분석 결과' },
  ];
  return (
    <div className="flex flex-col gap-4">
      <div className="overflow-hidden rounded-xl">
        <ModalScene height={400}>
          <ModalCard>
            <GradBar />
            <div className="flex items-center justify-between border-b px-5 py-4" style={{ borderColor: 'rgba(255,255,255,0.1)' }}>
              <div className="flex items-center gap-3">
                <div className="Modal-header-icon"><Download size={18} /></div>
                <div><p className="text-[16px] font-bold text-white">결과 PDF 저장</p><p className="text-[12px] text-white/60">저장할 항목을 선택해주세요.</p></div>
              </div>
              <CloseBtn />
            </div>
            <div className="p-5 space-y-3">
              {items.map(it => (
                <div key={it.label} className="flex items-center gap-3 rounded-xl p-3" style={{ background: 'rgba(0,0,0,0.2)', border: '1px solid rgba(255,255,255,0.1)' }}>
                  <div className="flex size-[22px] items-center justify-center rounded border-2" style={{ background:'var(--primary)', borderColor:'transparent' }}>
                    <Check size={13} className="text-white" />
                  </div>
                  <div><p className="text-[13px] font-semibold text-white">{it.label}</p><p className="text-[11px] text-white/50">{it.desc}</p></div>
                </div>
              ))}
            </div>
            <div className="flex gap-2 px-5 pb-5">
              <SecondBtn label="취소" /><PrimaryBtn label="PDF 저장" />
            </div>
          </ModalCard>
        </ModalScene>
      </div>
      <button type="button" onClick={() => setOpen(true)}
        className="self-start rounded-lg px-4 py-2 text-sm font-semibold text-white hover:opacity-80" style={{ background: 'var(--primary)' }}>
        Open PdfSaveModal
      </button>
      {open && <PdfSaveModal onConfirm={() => setOpen(false)} onCancel={() => setOpen(false)} />}
    </div>
  );
}

// ─── Section: Point Confirm ────────────────────────────────────────────────────
function PointConfirmDemo() {
  const [open, setOpen] = useState(false);
  const [enough, setEnough] = useState(true);
  const points = enough ? 3200 : 200;
  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-2 gap-3">
        {[true,false].map(e => (
          <div key={String(e)} className="overflow-hidden rounded-xl">
            <ModalScene height={340}>
              <ModalCard>
                <GradBar />
                <div className="border-b px-5 py-4" style={{ borderColor: 'rgba(255,255,255,0.1)' }}>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[16px] font-bold text-white flex items-center gap-2">🪙 포인트 차감</span>
                    <CloseBtn />
                  </div>
                  <div className="flex items-center justify-between rounded-xl p-3" style={{ background: 'rgba(0,0,0,0.25)', border:'1px solid rgba(255,255,255,0.1)' }}>
                    <div><p className="text-[9px] text-white/50">보유 포인트</p><p className="text-[16px] font-bold text-white/80">{e ? '3,200' : '200'}</p></div>
                    <div className="text-right"><p className="text-[9px] text-white/50">차감 포인트</p><p className="text-[20px] font-bold" style={{ color:'var(--primary)' }}>500</p></div>
                  </div>
                </div>
                <div className="p-5">
                  {e ? (
                    <p className="text-[12px] text-white/70 mb-3">500포인트를 사용하여 AI 분석 결과를 확인할까요?</p>
                  ) : (
                    <div className="flex flex-col items-center gap-2 py-2">
                      <div className="size-[36px] rounded-full flex items-center justify-center" style={{ background:'rgba(239,68,68,0.1)' }}>
                        <AlertTriangle size={18} className="text-red-400" />
                      </div>
                      <p className="text-[12px] text-center text-white/70">포인트가 부족합니다.</p>
                    </div>
                  )}
                  <div className="flex gap-2">
                    {e ? <><SecondBtn label="취소" /><PrimaryBtn label="확인" /></> : <PrimaryBtn label="포인트 충전하기" />}
                  </div>
                </div>
              </ModalCard>
            </ModalScene>
          </div>
        ))}
      </div>
      <div className="flex gap-3 flex-wrap">
        {[true,false].map(e => (
          <button key={String(e)} type="button" onClick={() => { setEnough(e); setOpen(true); }}
            className="rounded-lg px-4 py-2 text-sm font-semibold text-white hover:opacity-80" style={{ background:'var(--primary)' }}>
            Open · {e ? '포인트 충분' : '포인트 부족'}
          </button>
        ))}
      </div>
      {open && (
        <PointConfirmModal
          points={points} requiredPoints={500} isDeducting={false}
          onConfirm={() => setOpen(false)} onCancel={() => setOpen(false)}
        />
      )}
    </div>
  );
}

// ─── Section: Profile Form ────────────────────────────────────────────────────
function ProfileFormDemo() {
  const avatarColors = ['#7c5cfc','#ec4899','#f59e0b','#22c55e','#3b82f6','#ef4444'];
  return (
    <div className="overflow-hidden rounded-xl">
      <ModalScene height={480}>
        <DialogCard maxWidth={440}>
          <div className="sticky top-0 flex items-center justify-between border-b px-6 py-4" style={{ background:'#1c1b23', borderColor:'rgba(255,255,255,0.1)' }}>
            <span className="text-[18px] font-semibold text-white">프로필 추가</span>
            <CloseBtn />
          </div>
          <div className="p-6 space-y-5">
            {/* Avatar */}
            <div className="flex flex-col items-center gap-3">
              <div className="relative size-[80px] rounded-full" style={{ background:'linear-gradient(135deg,#7c5cfc,#ec4899)' }}>
                <span className="absolute inset-0 flex items-center justify-center text-[28px] font-bold text-white">김</span>
                <div className="absolute bottom-0 right-0 flex size-[24px] items-center justify-center rounded-full border-2" style={{ background:'var(--primary)', borderColor:'#1c1b23' }}>
                  <Upload size={12} className="text-white" />
                </div>
              </div>
              <div className="grid grid-cols-6 gap-2">
                {avatarColors.map((bg,i) => <div key={i} className="size-[28px] rounded-full cursor-pointer hover:opacity-80" style={{ background: bg, outline: i===0?'2px solid white':'none', outlineOffset:2 }} />)}
              </div>
            </div>
            {/* Fields */}
            <div className="rounded-lg p-3" style={{ background:'var(--bg600)', border:'1px solid rgba(255,255,255,0.1)' }}>
              <p className="mb-1 text-[11px] text-white/50">이름</p>
              <p className="text-[14px] text-white/80">김상은</p>
            </div>
            <div className="flex gap-3">
              {['고1','고2','고3','N수'].map((g,i) => (
                <div key={g} className="flex flex-1 items-center justify-center rounded-lg py-2 text-[13px] font-semibold"
                  style={{ background: i===2?'var(--primary)':'var(--bg600)', color: i===2?'white':'rgba(255,255,255,0.5)' }}>{g}</div>
              ))}
            </div>
            <div className="flex gap-3">
              <div className="flex flex-1 items-center justify-center rounded-[8px] py-2 text-[13px] font-semibold" style={{ background:'var(--bg500)', color:'rgba(255,255,255,0.5)' }}>취소</div>
              <div className="flex flex-1 items-center justify-center rounded-[8px] py-2 text-[13px] font-semibold text-white" style={{ background:'var(--primary)' }}>추가하기</div>
            </div>
          </div>
        </DialogCard>
      </ModalScene>
    </div>
  );
}

// ─── Section: Group Form ──────────────────────────────────────────────────────
function GroupFormDemo() {
  const [open, setOpen] = useState(false);
  return (
    <div className="flex flex-col gap-4">
      <div className="overflow-hidden rounded-xl">
        <ModalScene height={300}>
          <DialogCard maxWidth={380}>
            <div className="flex items-center justify-between border-b px-6 py-4" style={{ background:'#1c1b23', borderColor:'rgba(255,255,255,0.1)' }}>
              <span className="text-[18px] font-semibold text-white">새 그룹 만들기</span>
              <CloseBtn />
            </div>
            <div className="p-6 space-y-4">
              <div>
                <p className="mb-2 text-[13px] text-white/60">그룹 이름</p>
                <div className="rounded-lg px-3 py-2.5 text-[14px]" style={{ background:'var(--bg600)', border:'1.5px solid var(--primary)', color:'rgba(255,255,255,0.8)' }}>3학년 1반</div>
              </div>
              <div className="flex gap-3"><SecondBtn label="취소" /><PrimaryBtn label="만들기" /></div>
            </div>
          </DialogCard>
        </ModalScene>
      </div>
      <button type="button" onClick={() => setOpen(true)}
        className="self-start rounded-lg px-4 py-2 text-sm font-semibold text-white hover:opacity-80" style={{ background:'var(--primary)' }}>
        Open GroupFormModal
      </button>
      {open && (
        <Dialog open={open} onClose={() => setOpen(false)} title="새 그룹 만들기" maxWidth="sm">
          <div className="space-y-4">
            <div>
              <p className="mb-2 text-[13px] text-white/60">그룹 이름</p>
              <input className="w-full rounded-lg px-3 py-2.5 text-[14px] text-white outline-none focus:ring-2 focus:ring-purple-500" style={{ background:'var(--bg600)', border:'1px solid rgba(255,255,255,0.2)' }} placeholder="예: 3학년 1반, 스카이반..." />
            </div>
            <div className="flex gap-3">
              <button className="Modal-btn-close flex-1 py-2 rounded-[8px]" onClick={() => setOpen(false)}>취소</button>
              <button className="Modal-btn flex-1 py-2 rounded-[8px]" onClick={() => setOpen(false)}>만들기</button>
            </div>
          </div>
        </Dialog>
      )}
    </div>
  );
}

// ─── Section: Score Entry ─────────────────────────────────────────────────────
function ScoreEntryDemo() {
  const subjects = ['국어','수학','영어','탐구1','탐구2'];
  const fields = ['원점수','표준점수','백분위','등급'];
  return (
    <div className="overflow-hidden rounded-xl">
      <ModalScene height={420}>
        <ModalCard wide>
          <GradBar />
          <div className="flex items-center justify-between border-b px-5 py-3" style={{ borderColor:'rgba(255,255,255,0.1)' }}>
            <div className="flex items-center gap-3">
              <span className="text-[16px] font-bold text-white">성적 입력</span>
              <span className="rounded-full px-2 py-0.5 text-[11px]" style={{ background:'var(--primary20)', color:'var(--primary)' }}>학평</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="rounded-lg px-3 py-1 text-[12px] font-semibold text-white" style={{ background:'var(--primary)' }}>저장</div>
              <CloseBtn />
            </div>
          </div>
          <div className="p-4 overflow-x-auto">
            <table className="w-full text-[11px]">
              <thead>
                <tr style={{ borderBottom:'1px solid rgba(255,255,255,0.1)' }}>
                  <th className="pb-2 text-left text-white/50">과목</th>
                  {fields.map(f => <th key={f} className="pb-2 text-center text-white/50">{f}</th>)}
                </tr>
              </thead>
              <tbody>
                {subjects.map((s,i) => (
                  <tr key={s} style={{ borderBottom:'1px solid rgba(255,255,255,0.06)' }}>
                    <td className="py-2 text-white/80 font-medium">{s}</td>
                    {[92,130,95,'1'].map((v,j) => (
                      <td key={j} className="py-2 text-center">
                        <div className="mx-auto w-[52px] rounded py-1 text-[12px] text-center"
                          style={{ background:'rgba(255,255,255,0.08)', color: j===3?'#4ade80':'rgba(255,255,255,0.85)', border: i===0&&j===0?'1.5px solid var(--primary)':'1px solid rgba(255,255,255,0.1)' }}>
                          {i===0&&j===0 ? '92' : v}
                        </div>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </ModalCard>
      </ModalScene>
    </div>
  );
}

// ─── Section: Bulk Upload ─────────────────────────────────────────────────────
function BulkUploadDemo() {
  const steps: Array<'intro'|'preview'|'syncing'|'done'> = ['intro','preview','syncing','done'];
  const [step, setStep] = useState<'intro'|'preview'|'syncing'|'done'>('intro');
  const stepIdx = steps.indexOf(step);

  const groups = [
    { name: '3학년 1반', count: 18, status: 'updated' },
    { name: '3학년 2반', count: 22, status: 'created' },
    { name: 'N수반', count: 8, status: 'unchanged' },
  ];

  const statusColors: Record<string, string> = { updated:'#7c5cfc', created:'#22c55e', unchanged:'rgba(255,255,255,0.3)' };
  const statusLabels: Record<string, string> = { updated:'업데이트', created:'신규', unchanged:'변경없음' };

  return (
    <div className="flex flex-col gap-4">
      {/* Step tabs */}
      <div className="flex gap-2">
        {steps.map((s, i) => (
          <button key={s} type="button" onClick={() => setStep(s)}
            className="flex-1 rounded-lg py-1.5 text-[11px] font-semibold transition-colors"
            style={{ background: step===s?'var(--primary)':'var(--bg700)', color: step===s?'white':'rgba(255,255,255,0.5)' }}>
            {['① 소개','② 미리보기','③ 동기화중','④ 완료'][i]}
          </button>
        ))}
      </div>
      <div className="overflow-hidden rounded-xl">
        <ModalScene height={380}>
          <ModalCard>
            <GradBar />
            <div className="flex items-center justify-between border-b px-5 py-3" style={{ borderColor:'rgba(255,255,255,0.1)' }}>
              <div className="flex items-center gap-3">
                <div className="Modal-header-icon"><Upload size={18} /></div>
                <div><p className="text-[14px] font-bold text-white">Excel 일괄 성적 업로드</p>
                  <p className="text-[11px] text-white/50">스텝 {stepIdx+1} / 4</p>
                </div>
              </div>
              <CloseBtn />
            </div>
            <div className="p-5">
              {step === 'intro' && (
                <div className="space-y-3 text-center">
                  <div className="py-4 flex flex-col items-center gap-2">
                    <div className="size-[48px] rounded-2xl flex items-center justify-center" style={{ background:'var(--primary20)' }}>
                      <Upload size={22} style={{ color:'var(--primary)' }} />
                    </div>
                    <p className="text-[13px] text-white/70">Excel 파일을 드래그하거나 선택하세요</p>
                  </div>
                  <div className="h-[72px] rounded-xl border-2 border-dashed flex items-center justify-center text-[12px] text-white/30"
                    style={{ borderColor:'rgba(124,92,252,0.4)' }}>파일을 여기에 놓으세요</div>
                </div>
              )}
              {step === 'preview' && (
                <div className="space-y-2">
                  {groups.map(g => (
                    <div key={g.name} className="flex items-center justify-between rounded-lg px-3 py-2" style={{ background:'rgba(0,0,0,0.2)', border:'1px solid rgba(255,255,255,0.08)' }}>
                      <div className="flex items-center gap-2">
                        <ChevronDown size={12} className="text-white/30" />
                        <span className="text-[13px] text-white/80">{g.name}</span>
                        <span className="text-[11px] text-white/40">{g.count}명</span>
                      </div>
                      <span className="rounded-full px-2 py-0.5 text-[10px] font-semibold" style={{ background:`${statusColors[g.status]}22`, color:statusColors[g.status] }}>{statusLabels[g.status]}</span>
                    </div>
                  ))}
                </div>
              )}
              {step === 'syncing' && (
                <div className="flex flex-col items-center gap-4 py-4">
                  <Loader2 size={36} className="animate-spin" style={{ color:'var(--primary)' }} />
                  <p className="text-[13px] text-white/70">동기화 중입니다...</p>
                  <div className="w-full h-2 rounded-full overflow-hidden" style={{ background:'rgba(255,255,255,0.1)' }}>
                    <div className="h-full rounded-full" style={{ width:'65%', background:'var(--primary)' }} />
                  </div>
                </div>
              )}
              {step === 'done' && (
                <div className="flex flex-col items-center gap-3 py-4">
                  <div className="size-[48px] rounded-full flex items-center justify-center" style={{ background:'rgba(34,197,94,0.15)' }}>
                    <CheckCircle2 size={26} className="text-green-400" />
                  </div>
                  <p className="text-[15px] font-semibold text-white">동기화 완료!</p>
                  <p className="text-[12px] text-white/50">48명의 성적이 업데이트됐습니다.</p>
                </div>
              )}
              <div className="mt-4 flex gap-2">
                {step !== 'intro' && <SecondBtn label="이전" />}
                <PrimaryBtn label={step === 'done' ? '완료' : '다음'} />
              </div>
            </div>
          </ModalCard>
        </ModalScene>
      </div>
    </div>
  );
}

// ─── Section: Share ───────────────────────────────────────────────────────────
function ShareDemo() {
  const [hasPw, setHasPw] = useState(false);
  return (
    <div className="overflow-hidden rounded-xl">
      <ModalScene height={400}>
        <ModalCard>
          <GradBar />
          <div className="flex items-center justify-between border-b px-5 py-4" style={{ borderColor:'rgba(255,255,255,0.1)' }}>
            <div className="flex items-center gap-2">
              <LinkIcon size={18} style={{ color:'var(--primary)' }} />
              <span className="text-[16px] font-bold text-white">공유 링크 생성</span>
            </div>
            <CloseBtn />
          </div>
          <div className="p-5 space-y-4">
            {/* Password toggle */}
            <div className="flex items-center justify-between rounded-xl p-3" style={{ background:'rgba(0,0,0,0.2)', border:'1px solid rgba(255,255,255,0.1)' }}>
              <div className="flex items-center gap-2">
                <Lock size={14} className="text-white/60" />
                <span className="text-[13px] text-white/80">비밀번호 설정</span>
              </div>
              <div className="relative size-[22px] cursor-pointer" onClick={() => setHasPw(v => !v)}>
                <div className="h-[14px] w-[26px] rounded-full transition-colors" style={{ background: hasPw?'var(--primary)':'rgba(255,255,255,0.2)' }}>
                  <div className="absolute top-[1px] h-[12px] w-[12px] rounded-full bg-white transition-all" style={{ left: hasPw?'13px':'1px' }} />
                </div>
              </div>
            </div>
            {hasPw && (
              <div className="flex gap-2 justify-center">
                {[0,1,2,3].map(i => (
                  <div key={i} className="flex size-[40px] items-center justify-center rounded-xl text-[18px] font-bold text-white"
                    style={{ background:'rgba(0,0,0,0.3)', border:'1.5px solid rgba(124,92,252,0.5)' }}>
                    {i === 0 ? '3' : '·'}
                  </div>
                ))}
              </div>
            )}
            {/* URL */}
            <div className="flex items-center gap-2 rounded-xl p-3" style={{ background:'rgba(0,0,0,0.25)', border:'1px solid rgba(255,255,255,0.1)' }}>
              <span className="flex-1 truncate text-[12px] text-white/60">https://qupid.ai/share/abc123xyz</span>
              <Copy size={14} className="text-white/50 shrink-0" />
            </div>
            {/* SMS */}
            <div>
              <p className="mb-2 text-[12px] text-white/50">문자로 공유</p>
              <div className="flex gap-2">
                <div className="flex-1 rounded-lg px-3 py-2 text-[12px]" style={{ background:'rgba(0,0,0,0.2)', border:'1px solid rgba(255,255,255,0.1)', color:'rgba(255,255,255,0.5)' }}>010-0000-0000</div>
                <div className="flex items-center justify-center rounded-lg px-3 py-2 text-[12px] font-semibold text-white" style={{ background:'var(--primary)' }}>전송</div>
              </div>
            </div>
            <PrimaryBtn label="링크 생성하기" />
          </div>
        </ModalCard>
      </ModalScene>
    </div>
  );
}

// ─── Section: Intro Carousel ──────────────────────────────────────────────────
function IntroDemo() {
  const [slide, setSlide] = useState(0);
  const slides = ['AI 성적 분석','대학 라인업','전략 설계'];
  return (
    <div className="overflow-hidden rounded-xl">
      <ModalScene height={380}>
        <div className="relative overflow-hidden rounded-lg w-full" style={{ maxWidth:600, background:'linear-gradient(to bottom right,#2d2b37,#1c1b23)', border:'1px solid rgba(255,255,255,0.15)' }}>
          <GradBar />
          <div className="flex" style={{ height:340 }}>
            {/* Left text */}
            <div className="flex w-[38%] flex-col justify-center p-6 border-r" style={{ borderColor:'rgba(255,255,255,0.1)' }}>
              <div className="mb-2 text-[9px] uppercase tracking-widest" style={{ color:'var(--primary)' }}>Step {slide+1} of {slides.length}</div>
              <h3 className="text-[18px] font-bold text-white mb-2">{slides[slide]}</h3>
              <p className="text-[12px] text-white/60 leading-relaxed">AI가 분석한 결과를 직관적으로 확인하세요. 정확한 데이터를 기반으로 합니다.</p>
              <div className="mt-4 flex gap-1">
                {slides.map((_,i) => <div key={i} className="h-[6px] rounded-full transition-all" style={{ width: i===slide?20:6, background: i===slide?'var(--primary)':'rgba(255,255,255,0.2)' }} />)}
              </div>
            </div>
            {/* Right preview */}
            <div className="flex flex-1 items-center justify-center p-4" style={{ background:'rgba(0,0,0,0.2)' }}>
              <div className="w-full rounded-lg overflow-hidden" style={{ background:'rgba(255,255,255,0.05)', border:'1px solid rgba(255,255,255,0.1)', height:220 }}>
                <div className="flex items-center justify-center h-full text-white/20 text-[13px]">미리보기 이미지</div>
              </div>
            </div>
          </div>
          {/* Nav buttons */}
          <div className="absolute right-4 bottom-4 flex gap-2">
            <button type="button" onClick={() => setSlide(s => Math.max(0,s-1))}
              className="rounded-lg px-3 py-1.5 text-[12px] font-semibold text-white" style={{ background:'rgba(255,255,255,0.1)' }}>이전</button>
            <button type="button" onClick={() => setSlide(s => Math.min(slides.length-1,s+1))}
              className="rounded-lg px-3 py-1.5 text-[12px] font-semibold text-white" style={{ background:'var(--primary)' }}>
              {slide === slides.length-1 ? '시작하기' : '다음'}
            </button>
          </div>
        </div>
      </ModalScene>
    </div>
  );
}

// ─── Section: Bottom Drawer ───────────────────────────────────────────────────
function DrawerDemo() {
  const items = [
    { name: '김상은', score: 98, rank: 1 },
    { name: '이지현', score: 85, rank: 2 },
    { name: '박준호', score: 72, rank: 3 },
  ];
  return (
    <div className="overflow-hidden rounded-xl">
      <div className="relative" style={{ background:'var(--bg)', height:360 }}>
        {/* Page behind */}
        <div className="flex flex-col gap-3 p-5">
          {[70,50,80,45].map((w,i) => <div key={i} className="h-[10px] rounded-full" style={{ width:`${w}%`, background:'var(--bg600)' }} />)}
        </div>
        {/* Drawer from bottom */}
        <div className="absolute bottom-0 left-0 right-0 overflow-hidden rounded-t-[20px]"
          style={{ background:'#1a1929', border:'1px solid rgba(255,255,255,0.12)', borderBottom:'none', boxShadow:'0 -8px 32px rgba(0,0,0,0.4)' }}>
          {/* Drag handle */}
          <div className="flex justify-center pt-3 pb-1">
            <div className="h-[4px] w-[40px] rounded-full" style={{ background:'rgba(255,255,255,0.25)' }} />
          </div>
          <div className="px-4 pb-4">
            <div className="flex items-center justify-between mb-3">
              <span className="text-[13px] font-semibold text-white">비교 선택 ({items.length}명)</span>
              <div className="flex items-center gap-2">
                <div className="rounded-lg px-3 py-1 text-[11px] font-semibold text-white" style={{ background:'var(--primary)' }}>분석 시작</div>
              </div>
            </div>
            <div className="space-y-2">
              {items.map(it => (
                <div key={it.name} className="flex items-center justify-between rounded-lg px-3 py-2" style={{ background:'rgba(255,255,255,0.05)', border:'1px solid rgba(255,255,255,0.08)' }}>
                  <div className="flex items-center gap-2">
                    <GripVertical size={12} className="text-white/30" />
                    <div className="size-[24px] rounded-full flex items-center justify-center text-[10px] font-bold text-white" style={{ background:'var(--primary)' }}>{it.name[0]}</div>
                    <span className="text-[12px] text-white/80">{it.name}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[12px] text-white/60">{it.score}점</span>
                    <X size={12} className="text-white/30 cursor-pointer hover:text-white/70" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── API Reference tables ──────────────────────────────────────────────────────
function ApiTable({ rows }: { rows: Array<{ prop: string; type: string; def: string; desc: string }> }) {
  return (
    <div className="overflow-x-auto overflow-hidden rounded-xl border" style={{ borderColor:'var(--bg500)' }}>
      <table className="w-full text-sm">
        <thead>
          <tr style={{ background:'var(--bg800)', borderBottom:'1px solid var(--bg500)' }}>
            {['Prop','Type','Default','Description'].map(h => (
              <th key={h} className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider" style={{ color:'var(--bg300)' }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody style={{ background:'var(--bg900)' }}>
          {rows.map(r => (
            <tr key={r.prop} className="border-b last:border-0" style={{ borderColor:'var(--bg700)' }}>
              <td className="px-4 py-3 font-mono text-[13px]" style={{ color:'var(--primary)' }}>{r.prop}</td>
              <td className="px-4 py-3 font-mono text-[12px]" style={{ color:'var(--info)' }}>{r.type}</td>
              <td className="px-4 py-3 font-mono text-[12px]" style={{ color:'var(--bg300)' }}>{r.def}</td>
              <td className="px-4 py-3 text-[13px]" style={{ color:'var(--bg100)' }}>{r.desc}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// ─── Section header with id (scroll target) ───────────────────────────────────
function SectionHeader({ id, title, badge, description, from }: { id: string; title: string; badge?: string; description: string; from: string }) {
  return (
    <div id={id} className="mb-6 scroll-mt-8 border-b pb-4" style={{ borderColor:'var(--bg600)' }}>
      <div className="flex items-center gap-3 mb-2">
        <h2 className="text-[22px] font-bold" style={{ color:'var(--wh100)' }}>{title}</h2>
        {badge && <span className="rounded-full px-2.5 py-1 text-xs font-semibold" style={{ background:'var(--primary20)', color:'var(--primary)' }}>{badge}</span>}
      </div>
      <p className="text-[14px]" style={{ color:'var(--bg200)' }}>{description}</p>
      <code className="mt-2 block text-[12px]" style={{ color:'var(--bg300)' }}>import from '{from}'</code>
    </div>
  );
}

// ─── Main Guide ───────────────────────────────────────────────────────────────
export default function ModalGuide() {
  return (
    <div>
      {/* Page Header */}
      <GuideHeader
        title="Modal"
        description="레파지토리 전체에서 사용 중인 모달 · 다이얼로그 · 드로어 컴포넌트를 모았습니다. 모든 모달은 createPortal을 통해 document.body에 렌더링되며 z-index 레이어 계층에 맞게 관리됩니다. 카드를 클릭하면 타입별 미리보기 섹션으로 이동합니다."
        badge="11 Components"
        tags={['Overlay', 'Dialog', 'Drawer', 'Catalog']}
      />

      <div className="mb-10 h-px" style={{ background:'var(--bg600)' }} />

      {/* ── Catalog ── */}
      <div className="mb-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {MODAL_CATALOG.map((item) => (
          <Link
            key={item.thumbKey}
            href={modalGuideHref(item)}
            className="group overflow-hidden rounded-xl border transition-all hover:border-[var(--primary40)] hover:shadow-[0_8px_24px_rgba(124,92,252,0.12)]"
            style={{ borderColor: 'var(--bg500)', background: 'var(--bg900)' }}
          >
            <div className="overflow-hidden" style={{ height: 130, background: 'var(--bg800)' }}>
              {MODAL_THUMBS[item.thumbKey]}
            </div>
            <div className="border-t px-4 py-3" style={{ borderColor: 'var(--bg600)' }}>
              <p className="text-[14px] font-semibold transition-colors group-hover:text-[var(--primary)]" style={{ color: 'var(--wh100)' }}>
                {item.label}
              </p>
              <p className="mt-1 text-[13px] leading-relaxed" style={{ color: 'var(--bg300)' }}>
                {item.description}
              </p>
            </div>
          </Link>
        ))}
      </div>

      {/* ── Dialog Base ── */}
      <div className="mb-16">
        <SectionHeader id="dialog" title="Dialog (Base)" badge="Stable"
          description="모달의 기본 래퍼 컴포넌트. children, title, maxWidth prop으로 범용 다이얼로그를 만듭니다. createPortal을 사용해 document.body에 렌더링됩니다."
          from="@/components/ui/dialog" />
        <GuideSection title="Preview + Interactive" description="maxWidth prop으로 sm · md · lg · xl 크기를 설정합니다."
          preview={<DialogDemo />}
          code={`import { Dialog } from '@/components/ui/dialog';

<Dialog open={open} onClose={() => setOpen(false)} title="제목" maxWidth="md">
  <p>내용을 자유롭게 넣으세요.</p>
</Dialog>`} />
        <ApiTable rows={[
          { prop:'open',     type:'boolean',                def:'—',   desc:'모달 열림 여부' },
          { prop:'onClose',  type:'() => void',             def:'—',   desc:'닫기 콜백 (X 버튼 / 배경 클릭)' },
          { prop:'title',    type:'string',                 def:'—',   desc:'상단 헤더 타이틀' },
          { prop:'maxWidth', type:"'sm'|'md'|'lg'|'xl'",   def:"'md'",'desc':'최대 너비 (384·448·512·576px)' },
          { prop:'className',type:'string',                 def:'—',   desc:'Dialog 카드에 추가할 클래스' },
        ]} />
      </div>

      {/* ── ConfirmModal ── */}
      <div className="mb-16">
        <SectionHeader id="confirm" title="ConfirmModal" badge="Stable"
          description="확인·취소 액션이 있는 다이얼로그. default · point · strategy 세 variant를 지원합니다. 상단 gradient-bar와 Modal-box 디자인 시스템을 사용합니다."
          from="@/components/report/ConfirmModal" />
        <GuideSection title="3 Variants" description="variant prop으로 아이콘·정보 박스가 달라집니다."
          preview={<ConfirmDemo />}
          code={`<ConfirmModal
  title="삭제하시겠어요?"
  message="삭제된 데이터는 복구할 수 없습니다."
  variant="default"           // 'default' | 'point' | 'strategy'
  confirmText="삭제" cancelText="취소"
  onConfirm={handleConfirm} onCancel={handleCancel}
  // point variant 추가 props:
  points={3200} requiredPoints={500}
/>`} />
        <ApiTable rows={[
          { prop:'title',         type:'ReactNode',                   def:'—',         desc:'헤더 타이틀' },
          { prop:'message',       type:'ReactNode',                   def:'—',         desc:'본문 메시지' },
          { prop:'variant',       type:"'default'|'point'|'strategy'",def:"'default'", desc:'아이콘·정보 박스 종류' },
          { prop:'points',        type:'number',                      def:'0',         desc:'[point] 보유 포인트' },
          { prop:'requiredPoints',type:'number',                      def:'0',         desc:'[point] 차감 포인트' },
          { prop:'confirmText',   type:'string',                      def:"'확인'",    desc:'확인 버튼 텍스트' },
          { prop:'cancelText',    type:'string',                      def:"'취소'",    desc:'취소 버튼 텍스트' },
          { prop:'isProcessing',  type:'boolean',                     def:'false',     desc:'로딩 스피너 표시' },
        ]} />
      </div>

      {/* ── PdfSaveModal ── */}
      <div className="mb-16">
        <SectionHeader id="pdf-save" title="PdfSaveModal" badge="Stable"
          description="PDF 저장 항목(메인리포트·전체 라인업·전략 설계)을 체크박스로 선택하는 모달. 최소 1개 이상 선택해야 저장 버튼 활성화됩니다."
          from="@/components/report/PdfSaveModal" />
        <GuideSection title="Preview + Interactive"
          description="isGenerating prop으로 생성 중 스피너 상태를 표시합니다."
          preview={<PdfSaveDemo />}
          code={`<PdfSaveModal
  onConfirm={(options) => {
    // options: { mainReport, allView, strategy }
    console.log(options);
  }}
  onCancel={() => setOpen(false)}
  isGenerating={false}
/>`} />
        <ApiTable rows={[
          { prop:'onConfirm',   type:'(options: { mainReport: boolean; allView: boolean; strategy: boolean }) => void', def:'—', desc:'저장 버튼 클릭 시 선택된 옵션 반환' },
          { prop:'onCancel',    type:'() => void', def:'—',     desc:'취소 콜백' },
          { prop:'isGenerating',type:'boolean',    def:'false', desc:'PDF 생성 중 상태 (버튼 비활성화 + 스피너)' },
        ]} />
      </div>

      {/* ── PointConfirmModal ── */}
      <div className="mb-16">
        <SectionHeader id="point-confirm" title="PointConfirmModal" badge="Stable"
          description="포인트 차감 확인 모달. 보유 포인트가 충분할 때와 부족할 때 각각 다른 UI를 보여줍니다."
          from="@/components/report/PointConfirmModal" />
        <GuideSection title="충분 / 부족 두 가지 상태"
          description="points >= requiredPoints 여부에 따라 자동으로 UI가 전환됩니다."
          preview={<PointConfirmDemo />}
          code={`<PointConfirmModal
  points={3200}        // 보유 포인트
  requiredPoints={500} // 필요 포인트
  isDeducting={false}
  onConfirm={handleConfirm}
  onCancel={handleCancel}
/>`} />
        <ApiTable rows={[
          { prop:'points',         type:'number',    def:'—',     desc:'현재 보유 포인트' },
          { prop:'requiredPoints', type:'number',    def:'—',     desc:'차감될 포인트' },
          { prop:'isDeducting',    type:'boolean',   def:'false', desc:'처리 중 상태 (버튼 비활성화)' },
          { prop:'onConfirm',      type:'() => void',def:'—',     desc:'확인 버튼 클릭' },
          { prop:'onCancel',       type:'() => void',def:'—',     desc:'취소 / 배경 클릭' },
        ]} />
      </div>

      {/* ── ProfileFormModal ── */}
      <div className="mb-16">
        <SectionHeader id="profile-form" title="ProfileFormModal" badge="Stable"
          description="학생 프로필 생성/수정 모달. 아바타 선택·이름·학년·그룹 설정을 포함합니다. API 의존성이 있으므로 ProfileFormModal 컴포넌트를 직접 사용하세요."
          from="@/components/profile/ProfileFormModal" />
        <GuideSection title="Visual Preview"
          description="Dialog 래퍼 안에 폼이 들어갑니다. onSubmit은 Promise를 반환해야 합니다."
          preview={<ProfileFormDemo />}
          code={`<ProfileFormModal
  open={open}
  onClose={() => setOpen(false)}
  onSubmit={async (data) => {
    await profileService.create(data);
    setOpen(false);
  }}
  groups={groups}  // Group[]
  userUid={userUid}
  groupId={groupId}  // 사이드바 + 버튼으로 열 때
/>`} />
        <ApiTable rows={[
          { prop:'open',      type:'boolean',                def:'—', desc:'열림 여부' },
          { prop:'onClose',   type:'() => void',             def:'—', desc:'닫기 콜백' },
          { prop:'onSubmit',  type:'(data: ProfileFormData) => Promise<void>', def:'—', desc:'폼 제출 콜백' },
          { prop:'onDelete',  type:'() => Promise<void>',   def:'—', desc:'[편집] 삭제 콜백' },
          { prop:'profile',   type:'Profile',                def:'—', desc:'[편집] 수정할 프로필' },
          { prop:'groups',    type:'Group[]',                def:'—', desc:'그룹 목록' },
          { prop:'userUid',   type:'number',                 def:'—', desc:'사용자 UID' },
          { prop:'groupId',   type:'number',                 def:'—', desc:'기본 선택 그룹 ID' },
        ]} />
      </div>

      {/* ── GroupFormModal ── */}
      <div className="mb-16">
        <SectionHeader id="group-form" title="GroupFormModal" badge="Stable"
          description="그룹 생성/수정 다이얼로그. Dialog 컴포넌트를 래핑해 그룹명 입력 폼을 제공합니다."
          from="@/components/profile/GroupFormModal" />
        <GuideSection title="Preview + Interactive"
          description="group prop 유무로 '만들기' / '수정하기' 두 모드를 전환합니다."
          preview={<GroupFormDemo />}
          code={`<GroupFormModal
  open={open}
  onClose={() => setOpen(false)}
  onSubmit={async (data) => {
    await groupService.create(data);
    setOpen(false);
  }}
  group={undefined} // 편집 시: Group 객체 전달
/>`} />
        <ApiTable rows={[
          { prop:'open',     type:'boolean',                            def:'—', desc:'열림 여부' },
          { prop:'onClose',  type:'() => void',                        def:'—', desc:'닫기 콜백' },
          { prop:'onSubmit', type:'(data: GroupFormData) => Promise<void>', def:'—', desc:'폼 제출 콜백' },
          { prop:'group',    type:'Group',                              def:'—', desc:'[편집] 수정할 그룹 (없으면 생성 모드)' },
        ]} />
      </div>

      {/* ── ScoreEntryModal ── */}
      <div className="mb-16">
        <SectionHeader id="score-entry" title="ScoreEntryModal" badge="Stable"
          description="성적 입력·수정용 와이드 모달 (min-width 1100px). 학평·실채점 토글, 분리모드(g3), 과목별 점수표를 포함합니다."
          from="@/components/profile/ScoreEntryModal" />
        <GuideSection title="Visual Preview"
          description="성적표 편집이 가능한 테이블 형태입니다. 복잡한 API 의존성으로 인해 직접 import해서 사용하세요."
          preview={<ScoreEntryDemo />}
          code={`<ScoreEntryModal
  profile={profile}     // Profile
  round={round}         // ExamRound
  currentState={state}  // ProfileCurrentState
  onClose={() => setOpen(false)}
  onSaved={() => { refetch(); setOpen(false); }}
/>`} />
        <ApiTable rows={[
          { prop:'profile',      type:'Profile',             def:'—', desc:'편집할 학생 프로필' },
          { prop:'round',        type:'ExamRound',           def:'—', desc:'시험 회차' },
          { prop:'currentState', type:'ProfileCurrentState', def:'—', desc:'현재 성적 상태' },
          { prop:'fileId',       type:'number',              def:'—', desc:'성적 파일 ID (선택)' },
          { prop:'grade',        type:'GradeLevel',          def:'—', desc:'학년 레벨 (선택)' },
          { prop:'onClose',      type:'() => void',          def:'—', desc:'닫기 콜백' },
          { prop:'onSaved',      type:'() => void',          def:'—', desc:'저장 완료 콜백' },
        ]} />
      </div>

      {/* ── BulkGradeUploadModal ── */}
      <div className="mb-16">
        <SectionHeader id="bulk-upload" title="BulkGradeUploadModal" badge="Stable"
          description="Excel 일괄 성적 업로드 모달. 4단계(intro → preview → syncing → done) 플로우로 진행됩니다. framer-motion 애니메이션이 적용됩니다."
          from="@/components/profile/BulkGradeUploadModal" />
        <GuideSection title="4-Step Flow (인터랙티브 탭 전환)"
          description="intro: 파일 선택 → preview: 변경사항 확인 → syncing: 업로드 중 → done: 완료"
          preview={<BulkUploadDemo />}
          code={`<BulkGradeUploadModal
  open={open}
  onClose={() => setOpen(false)}
  groups={groups}       // GroupWithProfiles[]
  userUid={userUid}
  onSyncComplete={() => { refetch(); setOpen(false); }}
/>`} />
        <ApiTable rows={[
          { prop:'open',          type:'boolean',                 def:'—', desc:'열림 여부' },
          { prop:'onClose',       type:'() => void',              def:'—', desc:'닫기 콜백' },
          { prop:'groups',        type:'GroupWithProfiles[]',     def:'—', desc:'그룹+프로필 목록 (미리보기 매칭에 사용)' },
          { prop:'userUid',       type:'number',                  def:'—', desc:'사용자 UID (선택)' },
          { prop:'onSyncComplete',type:'() => void',              def:'—', desc:'동기화 완료 콜백 (선택)' },
        ]} />
      </div>

      {/* ── ShareModal ── */}
      <div className="mb-16">
        <SectionHeader id="share" title="ShareModal" badge="Stable"
          description="프로필 공유 링크 생성 모달. 비밀번호 설정(4자리 핀), URL 복사, SMS 전송 기능을 포함합니다. setup → result 두 단계로 진행됩니다."
          from="@/components/profile/ShareModal" />
        <GuideSection title="Setup + Result Flow"
          description="비밀번호 토글, 4자리 핀 입력, 링크 복사, SMS 전송까지 인터랙션이 포함됩니다."
          preview={<ShareDemo />}
          code={`<ShareModal
  profileId={profileId}  // number
  userUid={userUid}      // number
  usageLimit={1}         // 0: 조회만, 1+: 기능 사용
  onClose={() => setOpen(false)}
/>`} />
        <ApiTable rows={[
          { prop:'profileId',  type:'number',    def:'—', desc:'공유할 프로필 ID' },
          { prop:'userUid',    type:'number',    def:'—', desc:'사용자 UID' },
          { prop:'usageLimit', type:'number',    def:'1', desc:'이용 가능 횟수 (0: 조회전용)' },
          { prop:'onClose',    type:'() => void',def:'—', desc:'닫기 콜백' },
        ]} />
      </div>

      {/* ── IntroModal ── */}
      <div className="mb-16">
        <SectionHeader id="intro" title="IntroModal / PatchNoteModal" badge="Stable"
          description="온보딩·패치노트 슬라이드 캐러셀 모달. 좌(텍스트)·우(이미지) 분할 레이아웃, 이전/다음 네비게이션, 쿠키 기반 재표시 억제를 지원합니다."
          from="@/components/report/IntroModal" />
        <GuideSection title="Carousel Preview (인터랙티브)"
          description="slides 배열로 여러 슬라이드를 전달합니다. PatchNoteModal은 IntroModal을 래핑합니다."
          preview={<IntroDemo />}
          code={`<IntroModal
  isOpen={open}
  onClose={() => setOpen(false)}
  slides={[
    { title: 'AI 성적 분석', content: '...', image: '/path.png' },
    { title: '대학 라인업',  content: '...', image: '/path.png' },
  ]}
  cookieKey="intro-v1"   // 재표시 억제 쿠키 키
  currentSlide={slide}
  onPrev={() => setSlide(s => s - 1)}
  onNext={() => setSlide(s => s + 1)}
/>`} />
        <ApiTable rows={[
          { prop:'isOpen',       type:'boolean',    def:'—',     desc:'열림 여부' },
          { prop:'onClose',      type:'() => void', def:'—',     desc:'닫기 콜백' },
          { prop:'slides',       type:'Slide[]',    def:'—',     desc:'{ title, content, image } 배열' },
          { prop:'cookieKey',    type:'string',     def:'—',     desc:'재표시 억제 쿠키 이름' },
          { prop:'currentSlide', type:'number',     def:'0',     desc:'현재 슬라이드 인덱스 (외부 제어)' },
          { prop:'onPrev',       type:'() => void', def:'—',     desc:'이전 슬라이드' },
          { prop:'onNext',       type:'() => void', def:'—',     desc:'다음 슬라이드' },
        ]} />
      </div>

      {/* ── ComparisonDrawer ── */}
      <div className="mb-16">
        <SectionHeader id="drawer" title="ComparisonDrawer" badge="Stable"
          description="화면 하단에서 올라오는 비교 드로어. framer-motion spring 애니메이션, 드래그 핸들로 높이 조절(200~700px), 선택 항목 표시를 지원합니다."
          from="@/app/pro-dashboard/_components/ComparisonDrawer" />
        <GuideSection title="Bottom Drawer Preview"
          description="고정 하단 패널로 페이지 스크롤과 독립적으로 동작합니다. 드래그 핸들로 높이를 조절할 수 있습니다."
          preview={<DrawerDemo />}
          code={`<ComparisonDrawer
  selectedItems={selectedRows}  // 선택된 행 배열
  visibleColumns={columns}      // 표시할 컬럼 정의
  onClose={() => setSelected([])}
  onRemove={(item) => removeItem(item)}
/>`} />
        <ApiTable rows={[
          { prop:'selectedItems',  type:'any[]',     def:'—', desc:'비교할 선택 항목 배열' },
          { prop:'visibleColumns', type:'Column[]',  def:'—', desc:'표시할 컬럼 정의' },
          { prop:'onClose',        type:'() => void',def:'—', desc:'드로어 닫기 콜백' },
          { prop:'onRemove',       type:'(item) => void', def:'—', desc:'항목 제거 콜백' },
        ]} />
      </div>
    </div>
  );
}
