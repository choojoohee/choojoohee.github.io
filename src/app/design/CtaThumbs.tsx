import { type ReactNode } from 'react';

export function BottomCTAThumb() {
  return (
    <div className="relative flex h-full w-full flex-col overflow-hidden" style={{ background: 'var(--bg)' }}>
      <div className="flex flex-1 flex-col gap-[6px] p-[10px]">
        {[70, 50, 80, 45].map((w, i) => (
          <div key={i} className="h-[6px] rounded-full" style={{ width: `${w}%`, background: 'var(--bg600)' }} />
        ))}
      </div>
      <div className="flex shrink-0 flex-col gap-[6px] px-[10px] pb-[8px]">
        <div
          className="flex h-[22px] w-full items-center justify-center rounded-lg text-[10px] font-bold text-white"
          style={{ background: 'var(--primary)' }}
        >
          시작하기
        </div>
        <div className="flex h-[16px] w-full items-center justify-center text-[9px]" style={{ color: 'var(--wh40)' }}>
          건너뛰기
        </div>
      </div>
    </div>
  );
}

export function FloatGradThumb() {
  return (
    <div className="relative flex h-full w-full flex-col" style={{ background: 'var(--bg)' }}>
      <div className="flex flex-1 flex-col gap-[6px] p-[10px]">
        {[70, 50, 80].map((w, i) => (
          <div key={i} className="h-[6px] rounded-full" style={{ width: `${w}%`, background: 'var(--bg600)' }} />
        ))}
      </div>
      <div className="flex justify-center pb-[14px]">
        <div
          className="flex h-[30px] items-center gap-[8px] rounded-full px-[10px] text-[10px] text-white"
          style={{
            background: 'rgba(7,2,19,0.85)',
            outline: '1.5px solid rgba(168,54,255,0.6)',
            boxShadow: '0 6px 16px rgba(168,54,255,0.35)',
          }}
        >
          <span style={{ color: 'rgba(255,255,255,0.8)' }}>26년 7월 학평</span>
          <span
            className="rounded-full px-[7px] py-[2px] text-[9px] font-bold text-white"
            style={{ background: 'linear-gradient(60deg,#ff95e6,#a836ff,#2363e1)' }}
          >
            성적 수정
          </span>
        </div>
      </div>
    </div>
  );
}

export function FloatMultiThumb() {
  return (
    <div className="relative flex h-full w-full flex-col" style={{ background: 'var(--bg)' }}>
      <div className="flex flex-1 flex-col gap-[6px] p-[10px]">
        {[70, 50, 80].map((w, i) => (
          <div key={i} className="h-[6px] rounded-full" style={{ width: `${w}%`, background: 'var(--bg600)' }} />
        ))}
      </div>
      <div className="flex justify-center pb-[14px]">
        <div
          className="flex h-[30px] items-center gap-[6px] rounded-full px-[10px]"
          style={{
            background: 'rgba(7,2,19,0.85)',
            outline: '1.5px solid rgba(168,54,255,0.6)',
            boxShadow: '0 6px 16px rgba(168,54,255,0.35)',
          }}
        >
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="flex items-center gap-[3px]">
              {i > 1 && <div className="h-[12px] w-px" style={{ background: 'var(--wh30)' }} />}
              <div className="size-[8px] rounded-full" style={{ background: i === 1 ? 'var(--warning)' : 'var(--wh60)' }} />
              <div className="h-[4px] w-[14px] rounded-full" style={{ background: 'var(--wh30)' }} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function FloatWhiteThumb() {
  return (
    <div className="relative flex h-full w-full flex-col" style={{ background: 'var(--bg)' }}>
      <div className="flex flex-1 flex-col gap-[6px] p-[10px]">
        {[70, 50, 80].map((w, i) => (
          <div key={i} className="h-[6px] rounded-full" style={{ width: `${w}%`, background: 'var(--bg600)' }} />
        ))}
      </div>
      <div className="flex justify-center pb-[14px]">
        <div
          className="flex h-[30px] items-center gap-[7px] rounded-lg px-[12px]"
          style={{ background: 'white', boxShadow: '0 4px 16px rgba(0,0,0,0.4)' }}
        >
          <div className="h-[9px] w-[9px] rounded-[2px]" style={{ background: '#03C75A' }} />
          <span className="text-[9px] font-semibold" style={{ color: '#191919' }}>
            성적 일괄 등록
          </span>
          <div className="mx-[3px] h-[14px] w-px" style={{ background: 'rgba(0,0,0,0.1)' }} />
          {[1, 2, 3].map((i) => (
            <div key={i} className="size-[11px] rounded-full" style={{ background: 'rgba(0,0,0,0.12)' }} />
          ))}
        </div>
      </div>
    </div>
  );
}

export function CtaHubThumb() {
  return (
    <div className="grid h-full w-full grid-cols-2 grid-rows-2 gap-[4px] p-[8px]" style={{ background: 'var(--bg)' }}>
      {[
        <div key="b" className="flex items-end justify-center rounded-[4px] p-[4px]" style={{ background: 'var(--bg800)' }}>
          <div className="h-[10px] w-[80%] rounded-lg" style={{ background: 'var(--primary)' }} />
        </div>,
        <div key="g" className="flex items-end justify-center rounded-[4px] p-[4px]" style={{ background: 'var(--bg800)' }}>
          <div className="h-[12px] w-[70%] rounded-full" style={{ background: 'rgba(7,2,19,0.9)', outline: '1px solid rgba(168,54,255,0.5)' }} />
        </div>,
        <div key="m" className="flex items-end justify-center rounded-[4px] p-[4px]" style={{ background: 'var(--bg800)' }}>
          <div className="flex h-[12px] w-[75%] items-center justify-center gap-[2px] rounded-full" style={{ background: 'rgba(7,2,19,0.9)' }}>
            {[1, 2, 3].map((i) => (
              <div key={i} className="size-[3px] rounded-full bg-white/50" />
            ))}
          </div>
        </div>,
        <div key="w" className="flex items-end justify-center rounded-[4px] p-[4px]" style={{ background: 'var(--bg800)' }}>
          <div className="h-[12px] w-[72%] rounded-lg bg-white" />
        </div>,
      ]}
    </div>
  );
}

export const CTA_THUMBS: Record<string, ReactNode> = {
  bottom: <BottomCTAThumb />,
  'float-grad': <FloatGradThumb />,
  'float-multi': <FloatMultiThumb />,
  'float-white': <FloatWhiteThumb />,
  'cta-hub': <CtaHubThumb />,
};
