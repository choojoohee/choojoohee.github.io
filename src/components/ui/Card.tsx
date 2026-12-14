import type { HTMLAttributes } from "react";

export function Card({ className = "", style, children, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={`rounded-[26px] px-6 pt-6 pb-4 shadow-[0_12px_40px_rgba(0,0,0,0.18)] ${className}`}
      style={{ backgroundColor: "var(--card)", ...style }}
      {...props}
    >
      {children}
    </div>
  );
}
