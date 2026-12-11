'use client';

import { Sparkles, X, Coins, AlertCircle } from 'lucide-react';
import Image from 'next/image';

interface PointConfirmModalProps {
  points: number;
  requiredPoints: number;
  isDeducting: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export function PointConfirmModal({
  points,
  requiredPoints,
  isDeducting,
  onConfirm,
  onCancel,
}: PointConfirmModalProps) {
  const hasEnoughPoints = points >= requiredPoints;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center">
      {/* 배경 오버레이 */}
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-sm animate-fadeIn"
        onClick={!isDeducting ? onCancel : undefined}
      />

      {/* 모달 콘텐츠 */}
      <div className="relative bg-gradient-to-br from-[#2d2b37] to-[#1c1b23] border border-white/20  shadow-2xl max-w-md w-full mx-4 overflow-hidden animate-modal-slide-up">
        {/* 상단 그라데이션 효과 */}
        <div className="gradient-bar"/>

        {/* 헤더 */}
        <div className="relative p-6 border-b border-white/10">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <h3 className="text-[24px] font-bold text-white flex items-center gap-2">
                    <Image
                      src="/qupid-ai/images/ico-coin.svg"   
                      alt="포인트 아이콘"
                      width={32}
                      height={24}
                      className={`transition-transform duration-300 opacity-100`}
                      priority
                    />
                    정시
                    <Image
                      src="/qupid-ai/images/logo-pick-wh.svg"
                      alt="Pick 로고"
                      width={70}
                      height={28}
                      className="object-contain object-left"
                      priority
                      // Next Image 경고 방지: CSS로 너비만 바뀌더라도 비율 유지
                      style={{ height: 'auto' }}
                    />
              </h3>
            </div>
            
            {!isDeducting && (
              <button
                onClick={onCancel}
                className="size-8 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center transition-all duration-200 hover:scale-110 active:scale-95 group"
              >
                <X size={18} className="text-white/60 group-hover:text-white transition-colors" />
              </button>
            )}
          </div>

          {/* 포인트 정보 */}
          <div className="flex items-center justify-between p-4 bg-black/20 rounded-xl border border-white/10">
            <div className="flex items-center gap-3">
              <div>
                <p className="text-xs text-white/60 mb-0.5">보유 포인트</p>
                <p className="text-2xl font-semi-bold text-white/80">{points.toLocaleString()}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-xs text-white/60 mb-0.5">차감 포인트</p>
              <p className="text-3xl font-bold text-[var(--primary)]">{requiredPoints.toLocaleString()}</p>
            </div>
          </div>
        </div>

        {/* 본문 */}
        <div className="p-6">
          {hasEnoughPoints ? (
            <div className="space-y-4">
              <p className="text-white/80 text-base leading-relaxed">
                <strong className="text-[var(--primary)]">{requiredPoints}포인트</strong>를 사용하여 
                AI가 분석한 정시 Pick을 확인할까요?
              </p>
              
              <div className="p-4 bg-[var(--primary20)] border border-[var(--primary40)] rounded-[8px]">
                <p className="text-sm text-white/80 flex items-start gap-2">
                  <Sparkles size={16} className="mt-0.5 flex-shrink-0" />
                  <span>
                    당신의 성적표를 기반으로 Qupid AI가 대학 라인업과 똑똑한 정시 지원 전략을 제시해 드려요!
                  </span>
                </p>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex flex-col items-center gap-4 py-4">
                <div className="size-16 rounded-full bg-red-500/10 flex items-center justify-center">
                  <AlertCircle size={32} className="text-red-400" />
                </div>
                <div className="text-center space-y-2">
                  <h4 className="text-lg font-semibold text-white">포인트가 부족해요</h4>
                  <p className="text-white/60 text-sm">
                    라인업 분석을 위해서는 
                    <strong className="text-pink-500 font-semibold"> {requiredPoints}포인트</strong>가 필요합니다.
                  </p>
                </div>
              </div>
              
              <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-white/60">현재 보유</span>
                  <strong className="text-white">{points}포인트</strong>
                </div>
                <div className="flex items-center justify-between text-sm mt-2">
                  <span className="text-white/60">부족</span>
                  <strong className="text-red-400">{requiredPoints - points}포인트</strong>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* 액션 버튼 */}
        <div className="p-6 pt-0 flex gap-3">
          {hasEnoughPoints ? (
            <>
              <button
                onClick={onCancel}
                disabled={isDeducting}
                className="
                  flex-1 px-6 py-3 bg-white/5 
                  font-semibold rounded-[8px] 
                  hover:bg-white/10 text-white 
                  transition-all duration-200 
                  hover:scale-105 active:scale-95 
                  disabled:opacity-50 
                  disabled:cursor-not-allowed 
                  disabled:hover:scale-100"
              >
                취소
              </button>
              <button
                onClick={onConfirm}
                disabled={isDeducting}
                className="
                  bg-[var(--primary)] flex-1 px-6 py-3  text-white font-semibold 
                  rounded-[8px] transition-all duration-200 
                  hover:scale-105 active:scale-95 shadow-lg hover:shadow-purple-500/10 
                  disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 
                  flex items-center justify-center gap-2"
              >
                {isDeducting ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                    <span>처리 중...</span>
                  </>
                ) : (
                  <>
                    <span>확인</span>
                  </>
                )}
              </button>
            </>
          ) : (
            <button
              onClick={onCancel}
              className="
                bg-[var(--primary)] flex-1 px-6 py-3  text-white font-semibold 
                rounded-[8px] transition-all duration-200 
                hover:scale-105 active:scale-95 shadow-lg hover:shadow-purple-500/10 
                disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 
                flex items-center justify-center gap-2"
            >
              포인트 충전하기
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
