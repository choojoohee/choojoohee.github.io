import { type ReactNode } from 'react';

function MThumb({ children }: { children: ReactNode }) {
  return (
    <div className="flex h-full w-full items-center justify-center p-[10px]"
      style={{ background: 'rgba(0,0,0,0.65)', backdropFilter: 'blur(2px)' }}>
      <div className="w-full overflow-hidden" style={{ background: 'linear-gradient(to bottom right,#2d2b37,#1c1b23)', border: '1px solid rgba(255,255,255,0.18)' }}>
        {children}
      </div>
    </div>
  );
}
function MGradBar() { return <div className="h-[3px] w-full" style={{ background: 'linear-gradient(90deg,#906fef,#a836ff,#2363e1)' }} />; }

function ModalDialogThumb() {
  return (
    <div className="flex h-full w-full items-center justify-center p-[10px]" style={{ background: 'rgba(0,0,0,0.65)' }}>
      <div className="w-full overflow-hidden rounded-[8px]" style={{ background: '#1c1b23', border: '1px solid rgba(255,255,255,0.12)' }}>
        <div className="flex items-center justify-between border-b px-[10px] py-[7px]" style={{ borderColor: 'rgba(255,255,255,0.1)' }}>
          <div className="h-[7px] w-[40%] rounded-full bg-white/70" />
          <div className="size-[12px] rounded bg-white/10" />
        </div>
        <div className="space-y-[4px] p-[10px]">
          {[80,60,70].map((w,i) => <div key={i} className="h-[5px] rounded-full" style={{ width:`${w}%`, background:'rgba(255,255,255,0.15)' }} />)}
          <div className="flex gap-[5px] pt-[4px]">
            <div className="flex flex-1 items-center justify-center rounded-[4px] py-[4px] text-[7px] font-semibold text-white/60" style={{ background:'rgba(255,255,255,0.08)' }}>취소</div>
            <div className="flex flex-1 items-center justify-center rounded-[4px] py-[4px] text-[7px] font-semibold text-white" style={{ background:'var(--primary)' }}>확인</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ModalConfirmThumb() {
  return (
    <MThumb>
      <MGradBar />
      <div className="flex items-center gap-[5px] border-b px-[10px] py-[7px]" style={{ borderColor: 'rgba(255,255,255,0.1)' }}>
        <div className="size-[12px] rounded-full bg-yellow-400/80" />
        <div className="h-[7px] w-[40%] rounded-full bg-white/70" />
        <div className="ml-auto size-[12px] rounded bg-white/10" />
      </div>
      <div className="space-y-[4px] p-[10px]">
        <div className="h-[5px] w-[85%] rounded-full bg-white/25" />
        <div className="h-[5px] w-[65%] rounded-full bg-white/15" />
        <div className="flex gap-[5px] pt-[4px]">
          <div className="flex flex-1 items-center justify-center rounded-[4px] py-[4px] text-[7px] font-semibold text-white/50" style={{ background:'rgba(255,255,255,0.06)' }}>취소</div>
          <div className="flex flex-1 items-center justify-center rounded-[4px] py-[4px] text-[7px] font-semibold text-white" style={{ background:'var(--primary)' }}>확인</div>
        </div>
      </div>
    </MThumb>
  );
}

function ModalPdfThumb() {
  return (
    <MThumb>
      <MGradBar />
      <div className="flex items-center gap-[5px] border-b px-[10px] py-[6px]" style={{ borderColor:'rgba(255,255,255,0.1)' }}>
        <div className="flex size-[16px] items-center justify-center rounded-full" style={{ background:'var(--primary)' }}>
          <div className="size-[7px] rounded-sm bg-white" />
        </div>
        <div className="h-[6px] w-[38%] rounded-full bg-white/70" />
        <div className="ml-auto size-[10px] rounded bg-white/10" />
      </div>
      <div className="space-y-[4px] p-[8px]">
        {['메인리포트','전체 라인업','전략 설계'].map(t => (
          <div key={t} className="flex items-center gap-[5px] rounded-[3px] px-[5px] py-[3px]" style={{ background:'rgba(0,0,0,0.2)', border:'1px solid rgba(255,255,255,0.08)' }}>
            <div className="flex size-[8px] items-center justify-center rounded-[1px]" style={{ background:'var(--primary)' }}>
              <div className="size-[4px] bg-white" style={{ clipPath:'polygon(15% 50%,40% 75%,85% 20%,95% 30%,40% 90%,5% 60%)' }} />
            </div>
            <div className="h-[5px] flex-1 rounded-full bg-white/40" />
          </div>
        ))}
        <div className="flex gap-[4px] pt-[2px]">
          <div className="flex flex-1 items-center justify-center rounded-[3px] py-[3px] text-[6px] text-white/40" style={{ background:'rgba(255,255,255,0.05)' }}>취소</div>
          <div className="flex flex-1 items-center justify-center rounded-[3px] py-[3px] text-[6px] font-semibold text-white" style={{ background:'var(--primary)' }}>PDF 저장</div>
        </div>
      </div>
    </MThumb>
  );
}

function ModalPointThumb() {
  return (
    <MThumb>
      <MGradBar />
      <div className="flex items-center gap-[4px] border-b px-[10px] py-[6px]" style={{ borderColor:'rgba(255,255,255,0.1)' }}>
        <span className="text-[10px]">🪙</span>
        <div className="h-[6px] w-[35%] rounded-full bg-white/70" />
        <div className="ml-auto size-[10px] rounded bg-white/10" />
      </div>
      <div className="p-[8px]">
        <div className="flex items-center justify-between rounded-[4px] px-[7px] py-[5px] mb-[5px]" style={{ background:'rgba(0,0,0,0.25)', border:'1px solid rgba(255,255,255,0.1)' }}>
          <div><div className="h-[4px] w-[22px] rounded-full bg-white/30 mb-[2px]" /><div className="h-[7px] w-[28px] rounded-full bg-white/70" /></div>
          <div className="text-right"><div className="h-[4px] w-[22px] rounded-full bg-white/30 mb-[2px]" /><div className="h-[10px] w-[22px] rounded-full" style={{ background:'var(--primary)' }} /></div>
        </div>
        <div className="flex gap-[4px]">
          <div className="flex flex-1 items-center justify-center rounded-[3px] py-[3px] text-[6px] text-white/40" style={{ background:'rgba(255,255,255,0.05)' }}>취소</div>
          <div className="flex flex-1 items-center justify-center rounded-[3px] py-[3px] text-[6px] font-semibold text-white" style={{ background:'var(--primary)' }}>확인</div>
        </div>
      </div>
    </MThumb>
  );
}

function ModalProfileThumb() {
  return (
    <div className="flex h-full w-full items-center justify-center p-[10px]" style={{ background:'rgba(0,0,0,0.5)' }}>
      <div className="w-full overflow-hidden rounded-[6px]" style={{ background:'#1c1b23', border:'1px solid rgba(255,255,255,0.12)' }}>
        <div className="flex items-center justify-between border-b px-[8px] py-[5px]" style={{ borderColor:'rgba(255,255,255,0.1)' }}>
          <div className="h-[6px] w-[40%] rounded-full bg-white/70" />
          <div className="size-[10px] rounded bg-white/10" />
        </div>
        <div className="flex flex-col items-center gap-[5px] p-[8px]">
          <div className="size-[28px] rounded-full" style={{ background:'linear-gradient(135deg,#7c5cfc,#ec4899)' }} />
          <div className="flex gap-[3px]">
            {['#7c5cfc','#ec4899','#f59e0b','#22c55e'].map(bg => <div key={bg} className="size-[8px] rounded-full" style={{ background:bg }} />)}
          </div>
          <div className="h-[14px] w-full rounded-[3px]" style={{ background:'var(--bg600)', border:'1px solid rgba(255,255,255,0.1)' }} />
          <div className="flex w-full gap-[2px]">
            {['고1','고2','고3','N수'].map((g,i) => <div key={g} className="flex flex-1 items-center justify-center rounded-[2px] py-[2px] text-[6px]" style={{ background:i===2?'var(--primary)':'var(--bg600)', color:i===2?'white':'rgba(255,255,255,0.4)' }}>{g}</div>)}
          </div>
        </div>
      </div>
    </div>
  );
}

function ModalGroupThumb() {
  return (
    <div className="flex h-full w-full items-center justify-center p-[10px]" style={{ background:'rgba(0,0,0,0.5)' }}>
      <div className="w-full overflow-hidden rounded-[6px]" style={{ background:'#1c1b23', border:'1px solid rgba(255,255,255,0.12)' }}>
        <div className="flex items-center justify-between border-b px-[8px] py-[5px]" style={{ borderColor:'rgba(255,255,255,0.1)' }}>
          <div className="h-[6px] w-[45%] rounded-full bg-white/70" />
          <div className="size-[10px] rounded bg-white/10" />
        </div>
        <div className="space-y-[5px] p-[8px]">
          <div className="h-[4px] w-[30%] rounded-full bg-white/30" />
          <div className="h-[16px] rounded-[3px]" style={{ background:'var(--bg600)', border:'1.5px solid var(--primary)' }} />
          <div className="flex gap-[4px] pt-[2px]">
            <div className="flex flex-1 items-center justify-center rounded-[3px] py-[3px] text-[6px] text-white/40" style={{ background:'rgba(255,255,255,0.06)' }}>취소</div>
            <div className="flex flex-1 items-center justify-center rounded-[3px] py-[3px] text-[6px] font-semibold text-white" style={{ background:'var(--primary)' }}>만들기</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ModalScoreThumb() {
  return (
    <MThumb>
      <MGradBar />
      <div className="flex items-center justify-between border-b px-[8px] py-[5px]" style={{ borderColor:'rgba(255,255,255,0.1)' }}>
        <div className="h-[6px] w-[30%] rounded-full bg-white/70" />
        <div className="flex gap-[3px]">
          <div className="rounded-[2px] px-[4px] py-[1px] text-[5px] font-bold text-white" style={{ background:'var(--primary)' }}>저장</div>
          <div className="size-[10px] rounded bg-white/10" />
        </div>
      </div>
      <div className="p-[6px]">
        <div className="grid" style={{ gridTemplateColumns:'1fr 1fr 1fr 1fr 1fr', gap:2 }}>
          {['과목','원점수','표준점수','백분위','등급'].map(h => <div key={h} className="h-[5px] rounded-full bg-white/20" />)}
          {['국어','영어','수학'].map(s => ['s',92,130,95,'1'].map((v,j) => (
            <div key={`${s}-${j}`} className="h-[10px] rounded-[2px]" style={{ background: j===0?'rgba(255,255,255,0.1)':j===4?'rgba(74,222,128,0.2)':'rgba(255,255,255,0.08)', border:`1px solid ${j===1?'rgba(124,92,252,0.5)':'rgba(255,255,255,0.07)'}` }} />
          )))}
        </div>
      </div>
    </MThumb>
  );
}

function ModalBulkThumb() {
  return (
    <MThumb>
      <MGradBar />
      <div className="flex items-center gap-[5px] border-b px-[8px] py-[5px]" style={{ borderColor:'rgba(255,255,255,0.1)' }}>
        <div className="flex size-[14px] items-center justify-center rounded-full" style={{ background:'var(--primary)' }}>
          <div className="size-[7px] rounded-sm bg-white" />
        </div>
        <div className="h-[5px] w-[38%] rounded-full bg-white/60" />
        <div className="ml-auto size-[10px] rounded bg-white/10" />
      </div>
      <div className="space-y-[3px] p-[8px]">
        {[['3학년 1반','#7c5cfc'],['3학년 2반','#22c55e'],['N수반','rgba(255,255,255,0.3)']].map(([n,c]) => (
          <div key={n} className="flex items-center justify-between rounded-[3px] px-[5px] py-[2px]" style={{ background:'rgba(0,0,0,0.2)', border:'1px solid rgba(255,255,255,0.07)' }}>
            <div className="h-[5px] w-[40%] rounded-full bg-white/40" />
            <div className="h-[5px] w-[20%] rounded-full" style={{ background: c as string }} />
          </div>
        ))}
        <div className="flex gap-[4px] pt-[1px]">
          <div className="flex flex-1 items-center justify-center rounded-[3px] py-[3px] text-[6px] text-white/40" style={{ background:'rgba(255,255,255,0.05)' }}>이전</div>
          <div className="flex flex-1 items-center justify-center rounded-[3px] py-[3px] text-[6px] font-semibold text-white" style={{ background:'var(--primary)' }}>동기화</div>
        </div>
      </div>
    </MThumb>
  );
}

function ModalShareThumb() {
  return (
    <MThumb>
      <MGradBar />
      <div className="flex items-center gap-[4px] border-b px-[8px] py-[5px]" style={{ borderColor:'rgba(255,255,255,0.1)' }}>
        <div className="size-[8px] rounded-full" style={{ background:'var(--primary)' }} />
        <div className="h-[5px] w-[35%] rounded-full bg-white/60" />
        <div className="ml-auto size-[10px] rounded bg-white/10" />
      </div>
      <div className="space-y-[4px] p-[8px]">
        <div className="flex items-center justify-between rounded-[3px] px-[5px] py-[3px]" style={{ background:'rgba(0,0,0,0.2)', border:'1px solid rgba(255,255,255,0.08)' }}>
          <div className="h-[5px] w-[40%] rounded-full bg-white/30" />
          <div className="h-[8px] w-[16px] rounded-full bg-white/10" />
        </div>
        <div className="flex items-center gap-[3px] rounded-[3px] px-[5px] py-[3px]" style={{ background:'rgba(0,0,0,0.2)', border:'1px solid rgba(255,255,255,0.08)' }}>
          <div className="h-[5px] flex-1 rounded-full bg-white/20" />
          <div className="size-[7px] rounded-full bg-white/20" />
        </div>
        <div className="flex flex-1 items-center justify-center rounded-[3px] py-[3px] text-[6px] font-semibold text-white" style={{ background:'var(--primary)' }}>링크 생성</div>
      </div>
    </MThumb>
  );
}

function ModalIntroThumb() {
  return (
    <MThumb>
      <MGradBar />
      <div className="flex" style={{ height:92 }}>
        <div className="flex w-[38%] flex-col justify-center gap-[3px] border-r p-[7px]" style={{ borderColor:'rgba(255,255,255,0.1)' }}>
          <div className="h-[4px] w-[60%] rounded-full" style={{ background:'var(--primary)' }} />
          <div className="h-[6px] w-[90%] rounded-full bg-white/60" />
          <div className="space-y-[2px] mt-[2px]">
            {[80,65,70].map((w,i) => <div key={i} className="h-[3px] rounded-full bg-white/20" style={{ width:`${w}%` }} />)}
          </div>
          <div className="flex gap-[3px] mt-[3px]">
            {[0,1,2].map(i => <div key={i} className="h-[4px] rounded-full transition-all" style={{ width: i===0?14:4, background: i===0?'var(--primary)':'rgba(255,255,255,0.2)' }} />)}
          </div>
        </div>
        <div className="flex flex-1 items-center justify-center p-[5px]" style={{ background:'rgba(0,0,0,0.15)' }}>
          <div className="h-full w-full rounded-[3px]" style={{ background:'rgba(255,255,255,0.06)', border:'1px solid rgba(255,255,255,0.08)' }} />
        </div>
      </div>
      <div className="flex justify-end gap-[4px] px-[8px] py-[5px]">
        <div className="rounded-[3px] px-[6px] py-[2px] text-[6px] text-white/40" style={{ background:'rgba(255,255,255,0.06)' }}>이전</div>
        <div className="rounded-[3px] px-[6px] py-[2px] text-[6px] font-semibold text-white" style={{ background:'var(--primary)' }}>다음</div>
      </div>
    </MThumb>
  );
}

function ModalDrawerThumb() {
  return (
    <div className="relative h-full w-full overflow-hidden" style={{ background:'var(--bg)' }}>
      <div className="flex flex-col gap-[4px] p-[10px]">
        {[70,50,80].map((w,i) => <div key={i} className="h-[6px] rounded-full" style={{ width:`${w}%`, background:'var(--bg600)' }} />)}
      </div>
      <div className="absolute bottom-0 left-0 right-0 overflow-hidden rounded-t-[10px]" style={{ background:'#1a1929', border:'1px solid rgba(255,255,255,0.12)', borderBottom:'none' }}>
        <div className="flex justify-center pt-[5px] pb-[2px]"><div className="h-[3px] w-[24px] rounded-full bg-white/20" /></div>
        <div className="space-y-[3px] px-[8px] pb-[8px]">
          <div className="flex items-center justify-between">
            <div className="h-[5px] w-[30%] rounded-full bg-white/40" />
            <div className="rounded-[3px] px-[5px] py-[2px] text-[5px] font-semibold text-white" style={{ background:'var(--primary)' }}>분석</div>
          </div>
          {[1,2,3].map(i => (
            <div key={i} className="flex items-center justify-between rounded-[3px] px-[5px] py-[2px]" style={{ background:'rgba(255,255,255,0.05)', border:'1px solid rgba(255,255,255,0.07)' }}>
              <div className="flex items-center gap-[3px]">
                <div className="size-[8px] rounded-full" style={{ background:'var(--primary)' }} />
                <div className="h-[4px] w-[28px] rounded-full bg-white/40" />
              </div>
              <div className="h-[4px] w-[14px] rounded-full bg-white/20" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export const MODAL_THUMBS: Record<string, ReactNode> = {
  'modal-dialog':  <ModalDialogThumb />,
  'modal-confirm': <ModalConfirmThumb />,
  'modal-pdf':     <ModalPdfThumb />,
  'modal-point':   <ModalPointThumb />,
  'modal-profile': <ModalProfileThumb />,
  'modal-group':   <ModalGroupThumb />,
  'modal-score':   <ModalScoreThumb />,
  'modal-bulk':    <ModalBulkThumb />,
  'modal-share':   <ModalShareThumb />,
  'modal-intro':   <ModalIntroThumb />,
  'modal-drawer':  <ModalDrawerThumb />,
};
