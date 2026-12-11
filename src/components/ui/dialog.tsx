/**
 * Dialog/Modal Component - 모달 베이스
 */

'use client';

import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { cn } from '@/lib/utils';

interface DialogProps {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
  title?: string;
  className?: string;
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl';
}

export function Dialog({ open, onClose, children, title, className, maxWidth = 'md' }: DialogProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    return () => setMounted(false);
  }, []);

  if (!open) return null;

  const maxWidthClasses = {
    sm: 'max-w-sm',
    md: 'max-w-md',
    lg: 'max-w-lg',
    xl: 'max-w-xl',
  };

  const dialogContent = (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/80 backdrop-blur-sm animate-fadeIn z-[100000]"
        onClick={onClose}
      />

      {/* Dialog */}
      <div className="fixed inset-0 flex items-center justify-center p-4 z-[100001]">
        <div
          className={cn(
            'relative bg-[#1c1b23] border border-white/10 rounded-[16px] shadow-2xl',
            maxWidthClasses[maxWidth],
            'w-full max-h-[90vh] overflow-y-auto scrollbar-custom',
            'animate-modalZoomIn',
            className
          )}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          {title && (
            <div className="sticky top-0 bg-[#1c1b23] border-b border-white/10 px-6 py-4 flex items-center justify-between z-10">
              <h2 className="text-[20px] font-semibold text-white">{title}</h2>
              <button
                onClick={onClose}
                className="text-white/60 hover:text-white transition-colors"
              >
                <X size={24} />
              </button>
            </div>
          )}

          {/* Content */}
          <div className="p-6">{children}</div>
        </div>
      </div>
    </>
  );

  // Portal을 통해 body에 렌더링 (사이드바보다 위에 표시)
  if (!mounted) return null;
  return createPortal(dialogContent, document.body);
}

