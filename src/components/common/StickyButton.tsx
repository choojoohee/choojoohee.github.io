import React from "react";

type StickyButtonProps = {
  leftPosition?: string; // fixed 바의 시작 위치 (ex: 사이드바 열렸을 때)
  className?: string;    // 바 자체 flex/size/padding/justify 등 전부 여기서 제어
  children: React.ReactNode;
};

export default function StickyButton({
  leftPosition = "left-0",
  className = "",
  children,
}: StickyButtonProps) {
  return (
    <div
      className={`fixed bottom-6 ${leftPosition} right-0 z-[3] pointer-events-auto animate-sticky-slide-up transition-all duration-300`}
    >
      <div className="max-w-[1600px] mx-auto px-[30px] sm:px-[50px] flex justify-center">
        <div
        style={{
                boxShadow: "0 10px 20px var(--wh30)",
                transition: "all 0.3s ease",
                display: "flex",
                alignItems: "center",
            }}
          className={`
            BorderShiny
            ${className}
          `}
        >
          {children}
        </div>
      </div>
    </div>
  );
}

// 필요시 쓸 수 있는 Divider (편집 모드 등)
export function StickyDivider() {
  return (
    <div className="px-2 sm:px-8 flex items-center">
      <div className="h-[22px] w-px bg-[var(--wh30)]" />
    </div>
  );
}

// 공통 액션 버튼
type StickyActionProps = {
  onClick?: () => void;
  disabled?: boolean;
  gap?: "tight" | "normal";
  withGroup?: boolean; 
  danger?: boolean;   
  className?: string;  
  children: React.ReactNode;
};

export function StickyAction({
  onClick,
  disabled = false,
  gap = "normal",
  withGroup = false,
  danger = false,
  className = "",
  children,
}: StickyActionProps) {
  // 공통 베이스 스타일: 레이아웃 + 폰트 + transition
  const base =
    "flex flex-col sm:flex-row items-center text-[var(--wh100)] font-semibold text-base transition-all duration-200";


  const gapClass = gap === "tight"
    ? "gap-0.5 sm:gap-1"
    : "gap-1 sm:gap-2";

  const interactive = disabled
    ? "opacity-50 cursor-not-allowed"
    : "hover:scale-110 hover:opacity-90 active:scale-95";


  const groupClass = withGroup ? "group" : "";

  const dangerClass = danger
    ? "[&>*]:transition-colors hover:[&>*]:text-[var(--warning)]"
    : "";

   
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${base} ${gapClass} ${interactive} ${groupClass} ${dangerClass} ${className}`}
    >
      {children}
    </button>
  );
}
