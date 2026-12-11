'use client';

import { X, AlertTriangle, Sparkles } from 'lucide-react';
import Image from 'next/image';
import { createPortal } from 'react-dom';
import { useEffect, useState } from 'react';

interface ConfirmModalProps {
  title: React.ReactNode; // 문자열뿐만 아니라 컴포넌트도 허용 (로고 등)
  message?: React.ReactNode;
  children?: React.ReactNode;
  confirmText?: string;
  cancelText?: string;
  onConfirm: () => void;
  onCancel: () => void;
  isProcessing?: boolean;

  // 변형 (Variant)
  variant?: 'default' | 'point' | 'strategy';

  // Point Variant Props
  points?: number;
  requiredPoints?: number;
  isDeducting?: boolean; // 포인트 차감 중 상태 (isProcessing과 동일 역할이지만 기존 코드 호환)

  // Strategy Variant Props
  remainingSlots?: number;

  // Shared View Props (공유 프로필 뷰)
  isSharedView?: boolean;
  remainingUsage?: number; // 남은 사용 횟수
}

export function ConfirmModal({
  title,
  message,
  children,
  confirmText = '확인',
  cancelText = '취소',
  onConfirm,
  onCancel,
  isProcessing = false,
  variant = 'default',
  points = 0,
  requiredPoints = 0,
  isDeducting = false,
  remainingSlots = 0,
  isSharedView = false,
  remainingUsage = 0,
}: ConfirmModalProps) {

  const processing = isProcessing || isDeducting;
  const hasEnoughPoints = variant === 'point' ? points >= requiredPoints : true;
  const willUseTicket = variant === 'point' && !isSharedView && points < requiredPoints;

  // Portal 마운트 상태
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
    return () => setMounted(false);
  }, []);

  // 헤더 아이콘 렌더링
  const renderHeaderIcon = () => {
    if (variant === 'point') {
      return (
        <Image
          src="/qupid-ai/images/ico-coin.svg"
          alt="포인트 아이콘"
          width={32}
          height={24}
          className="mr-2"
        />
      );
    }
    if (variant === 'strategy') {
      return (
        <div className="size-10 rounded-full bg-[var(--primary)] flex items-center justify-center animate-glow mr-3">
          <Sparkles className="text-white" size={20} />
        </div>
      );
    }
    return <AlertTriangle className="text-yellow-500 mr-2" size={24} />;
  };

  // 정보 박스 렌더링 (헤더 하단)
  const renderInfoBox = () => {
    if (variant === 'point') {
      // 공유 뷰에서는 사용 횟수만 표시
      if (isSharedView) {
        return (
          <div className="flex items-center justify-center p-4 bg-black/20 rounded-xl border border-white/10 mt-4">
            <div className="text-center">
              <p className="text-xs text-white/60 mb-0.5">잔여 이용 횟수</p>
              <p className="text-3xl font-bold text-[var(--primary)]">{remainingUsage}회</p>
            </div>
          </div>
        );
      }

      // 일반 뷰에서는 포인트 정보 표시
      return (
        <div className="flex items-center justify-between p-4 bg-black/20 rounded-xl border border-white/10 mt-4">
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
      );
    }
    if (variant === 'strategy') {
      // 슬롯 삭제 가능으로 분석 횟수 제한 UI 제거
      return null;
    }
    return null;
  };

  // Portal을 통해 body에 직접 렌더링
  const modalContent = (
    <div className="fixed inset-0 flex items-center justify-center z-[100000]">
      {/* 배경 오버레이 */}
      <div
        className="absolute inset-0 bg-black/90 backdrop-blur-md animate-fadeIn"
        onClick={!processing ? onCancel : undefined}
      />

      {/* 모달 콘텐츠 */}
      <div className="Modal-box relative z-10">
        {/* 상단 그라데이션 효과 */}
        <div className="gradient-bar" />

        {/* 헤더 */}
        <div className="relative p-6 border-b border-white/10">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              {renderHeaderIcon()}
              <div className="text-[20px] font-bold text-white flex items-center">
                {title}
              </div>
            </div>

            {!processing && (
              <button
                onClick={onCancel}
                className="size-8 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center transition-all duration-200 hover:scale-110 active:scale-95 group"
              >
                <X size={18} className="text-white/60 group-hover:text-white transition-colors" />
              </button>
            )}
          </div>

          {renderInfoBox()}
        </div>

        {/* 본문 */}
        <div className="p-6">
          {message && (
            <div className="text-white/80 text-base leading-relaxed whitespace-pre-wrap mb-4">
              {message}
            </div>
          )}
          {children}

          {/* 이용권 안내 메시지 */}
          {willUseTicket && (
            <div className="mt-4 p-3 bg-purple-500/10 border border-purple-500/30 rounded-lg">
              <p className="text-sm text-white/80 leading-relaxed">
                💡 포인트가 부족하지만 <strong className="text-[var(--primary)]">이용권</strong>이 있다면 자동으로 사용됩니다.
              </p>
            </div>
          )}
        </div>

        {/* 액션 버튼 */}
        <div className={`p-6 pt-0 flex gap-3 ${!cancelText ? 'justify-center' : ''}`}>
          {cancelText && (
            <button
              onClick={onCancel}
              disabled={processing}
              className="Modal-btn-close"
            >
              {cancelText}
            </button>
          )}
          <button
            onClick={onConfirm}
            disabled={processing}
            className="Modal-btn"
          >
            {processing ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                <span>처리 중...</span>
              </>
            ) : (
              <span>{confirmText}</span>
            )}
          </button>
        </div>
      </div>
    </div>
  );

  // 클라이언트에서만 Portal 렌더링
  if (!mounted) return null;
  return createPortal(modalContent, document.body);
}
