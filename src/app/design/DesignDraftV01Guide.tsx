'use client';

import { useState, useRef, useEffect } from 'react';
import { ChevronDown, ExternalLink, Monitor, Smartphone } from 'lucide-react';

interface DraftVersion {
  key: string;
  label: string;
  path: string;
}

const VERSIONS: DraftVersion[] = [
  { key: 'v.01', label: 'v.01', path: '/design/demo/v.01' },
];

type Device = 'pc' | 'mobile';

export default function DesignDraftV01Guide() {
  const [selectedKey, setSelectedKey] = useState(VERSIONS[0].key);
  const [device, setDevice] = useState<Device>('pc');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const version = VERSIONS.find((v) => v.key === selectedKey) ?? VERSIONS[0];
  const fullHref = `/qupid-ai${version.path}`;

  useEffect(() => {
    if (!dropdownOpen) return;
    const onClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) setDropdownOpen(false);
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, [dropdownOpen]);

  return (
    <div className="flex h-full min-h-0 w-full flex-col">
      {/* Toolbar */}
      <div
        className="flex h-12 shrink-0 items-center justify-between border-b px-4"
        style={{ borderColor: 'var(--wh10)', background: 'var(--bg1000)' }}
      >
        <div ref={dropdownRef} className="relative">
          <button
            type="button"
            onClick={() => setDropdownOpen((v) => !v)}
            className="flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[14px] font-semibold transition-colors hover:bg-white/10"
            style={{ color: 'var(--wh90)' }}
          >
            {version.label}
            <ChevronDown size={14} style={{ color: 'var(--bg300)' }} />
          </button>

          {dropdownOpen && (
            <div
              className="absolute left-0 top-[calc(100%+6px)] z-10 w-[140px] overflow-hidden rounded-lg py-1 shadow-xl"
              style={{ background: 'var(--bg700)', border: '1px solid var(--wh10)' }}
            >
              {VERSIONS.map((v) => (
                <button
                  key={v.key}
                  type="button"
                  onClick={() => { setSelectedKey(v.key); setDropdownOpen(false); }}
                  className="flex w-full items-center px-3 py-2 text-left text-[13px] transition-colors hover:bg-white/10"
                  style={{ color: v.key === selectedKey ? 'var(--primary)' : 'var(--wh80)', fontWeight: v.key === selectedKey ? 600 : 400 }}
                >
                  {v.label}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex items-center gap-[2px] rounded-[10px] p-[3px]" style={{ background: 'var(--bg800)' }}>
          <button
            type="button"
            onClick={() => setDevice('pc')}
            title="PC"
            className="flex items-center gap-[6px] rounded-[7px] px-3 py-[6px] text-[12px] font-semibold transition-all"
            style={device === 'pc' ? { background: 'var(--wh100)', color: 'var(--bg1000)' } : { color: 'var(--wh60)' }}
          >
            <Monitor size={15} />
          </button>
          <button
            type="button"
            onClick={() => setDevice('mobile')}
            title="Mobile"
            className="flex items-center gap-[6px] rounded-[7px] px-3 py-[6px] text-[12px] font-semibold transition-all"
            style={device === 'mobile' ? { background: 'var(--wh100)', color: 'var(--bg1000)' } : { color: 'var(--wh60)' }}
          >
            <Smartphone size={15} />
          </button>
          <div className="mx-[4px] h-[16px] w-px" style={{ background: 'var(--wh10)' }} />
          <a
            href={fullHref}
            target="_blank"
            rel="noreferrer"
            title="새 탭에서 전체 화면으로 열기"
            className="flex items-center gap-[6px] rounded-[7px] px-3 py-[6px] text-[12px] font-semibold transition-colors hover:bg-white/10"
            style={{ color: 'var(--wh60)' }}
          >
            <ExternalLink size={15} />
            전체보기
          </a>
        </div>

        <div className="w-[76px]" aria-hidden />
      </div>

      {/* Preview — radius 적용된 프레임 안에 실제 화면을 넣습니다 */}
      <div className="flex min-h-0 flex-1 items-start justify-center overflow-auto p-5" style={{ background: 'var(--bg800)' }}>
        <div
          className="h-full overflow-hidden rounded-2xl shadow-2xl transition-[width] duration-200"
          style={{ width: device === 'pc' ? '100%' : '390px', background: 'var(--bg)', border: '1px solid var(--wh10)' }}
        >
          <iframe
            key={version.key}
            src={fullHref}
            title={`${version.label} 미리보기`}
            className="h-full w-full border-0"
            style={{ background: 'var(--bg)' }}
          />
        </div>
      </div>
    </div>
  );
}
