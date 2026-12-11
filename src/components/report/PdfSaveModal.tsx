'use client';

import { Sparkles, X, Download, Check } from 'lucide-react';
import { useState } from 'react';

interface PdfSaveModalProps {
  onConfirm: (options: { mainReport: boolean; allView: boolean; strategy: boolean }) => void;
  onCancel: () => void;
  isGenerating?: boolean;
}

export function PdfSaveModal({
  onConfirm,
  onCancel,
  isGenerating = false,
}: PdfSaveModalProps) {
  const [mainReport, setMainReport] = useState(true);
  const [allView, setAllView] = useState(true);
  const [strategy, setStrategy] = useState(true);

  const handleConfirm = () => {
    if (!mainReport && !allView && !strategy) {
      return; // 최소 하나는 선택해야 함
    }
    onConfirm({ mainReport, allView, strategy });
  };

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center">
      {/* 배경 오버레이 */}
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-sm animate-fadeIn"
        onClick={!isGenerating ? onCancel : undefined}
      />

      {/* 모달 콘텐츠 */}
      <div className="Modal-box">
        {/* 상단 그라데이션 효과 */}
        <div className="gradient-bar"/>

        {/* 헤더 */}
        <div className="relative p-6 border-b border-white/10">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="Modal-header-icon">
                <Download size={20} />
              </div>
              <h3 className="text-xl font-bold text-white">
                결과 PDF 저장
                <p className="text-white/80 text-base font-normal">
                  저장할 리포트 항목을 선택해주세요.
                </p>
              </h3>
            </div>
            
            {!isGenerating && (
              <button
                onClick={onCancel}
                className="size-8 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center transition-all duration-200 hover:scale-110 active:scale-95 group"
              >
                <X size={18} className="text-white/60 group-hover:text-white transition-colors" />
              </button>
            )}
          </div>
        </div>

        {/* 본문 */}
        <div className="p-6">
          <div className="space-y-4">

            
            {/* 체크박스 옵션 */}
            <div className="space-y-3">
              {/* 메인리포트 */}
              <label className="flex items-center gap-3 p-4 bg-black/20 rounded-xl border border-white/10 hover:bg-white/5 cursor-pointer transition-all duration-200 group">
                <div className="relative">
                  <input
                    type="checkbox"
                    checked={mainReport}
                    onChange={(e) => setMainReport(e.target.checked)}
                    disabled={isGenerating}
                    className="sr-only"
                  />
                  <div className={`
                    size-6 rounded border-2 flex items-center justify-center transition-all duration-200
                    ${mainReport 
                      ? 'bg-[var(--primary)] border-transparent' 
                      : 'border-white/30 bg-transparent group-hover:border-white/50'
                    }
                    ${isGenerating ? 'opacity-50 cursor-not-allowed' : ''}
                  `}>
                    {mainReport && (
                      <Check size={16} className="text-white" />
                    )}
                  </div>
                </div>
                <div className="flex-1">
                  <p className="text-white font-semibold">메인리포트</p>
                  <p className="text-white/60 text-sm">AI 분석 결과 및 추천 라인업</p>
                </div>
              </label>

              {/* 전체보기 */}
              <label className="flex items-center gap-3 p-4 bg-black/20 rounded-xl border border-white/10 hover:bg-white/5 cursor-pointer transition-all duration-200 group">
                <div className="relative">
                  <input
                    type="checkbox"
                    checked={allView}
                    onChange={(e) => setAllView(e.target.checked)}
                    disabled={isGenerating}
                    className="sr-only"
                  />
                  <div className={`
                    size-6 rounded border-2 flex items-center justify-center transition-all duration-200
                    ${allView 
                      ? 'bg-[var(--primary)] border-transparent' 
                      : 'border-white/30 bg-transparent group-hover:border-white/50'
                    }
                    ${isGenerating ? 'opacity-50 cursor-not-allowed' : ''}
                  `}>
                    {allView && (
                      <Check size={16} className="text-white" />
                    )}
                  </div>
                </div>
                <div className="flex-1">
                  <p className="text-white font-semibold">전체 라인업</p>
                  <p className="text-white/60 text-sm">모든 추천 대학 목록</p>
                </div>
              </label>

              {/* 전략 설계 */}
              <label className="flex items-center gap-3 p-4 bg-black/20 rounded-xl border border-white/10 hover:bg-white/5 cursor-pointer transition-all duration-200 group">
                <div className="relative">
                  <input
                    type="checkbox"
                    checked={strategy}
                    onChange={(e) => setStrategy(e.target.checked)}
                    disabled={isGenerating}
                    className="sr-only"
                  />
                  <div className={`
                    size-6 rounded border-2 flex items-center justify-center transition-all duration-200
                    ${strategy 
                      ? 'bg-[var(--primary)] border-transparent' 
                      : 'border-white/30 bg-transparent group-hover:border-white/50'
                    }
                    ${isGenerating ? 'opacity-50 cursor-not-allowed' : ''}
                  `}>
                    {strategy && (
                      <Check size={16} className="text-white" />
                    )}
                  </div>
                </div>
                <div className="flex-1">
                  <p className="text-white font-semibold">전략 설계</p>
                  <p className="text-white/60 text-sm">AI 전략 코멘터리 및 분석 결과</p>
                </div>
              </label>
            </div>
          </div>
        </div>

        {/* 액션 버튼 */}
        <div className="p-6 pt-0 flex gap-3">
          <button
            onClick={onCancel}
            disabled={isGenerating}
            className="Modal-btn-close"
          >
            취소
          </button>
          <button
            onClick={handleConfirm}
            disabled={isGenerating || (!mainReport && !allView && !strategy)}
            className="
              bg-[var(--primary)] flex-1 px-6 py-3  text-white font-semibold 
              rounded-[8px] transition-all duration-200 
              hover:scale-105 active:scale-95 shadow-lg hover:shadow-purple-500/10 
              disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 
              flex items-center justify-center gap-2"
          >
            {isGenerating ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                <span>생성 중...</span>
              </>
            ) : (
              <>
                <Download size={18} />
                <span>PDF 저장</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

