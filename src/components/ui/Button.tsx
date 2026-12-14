import type { ButtonHTMLAttributes } from "react";

export function Button({ className = "", style, children, type = "button", ...props }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type={type}
      className={`flex h-11 w-11 items-center justify-center rounded-full text-neutral-900 transition hover:brightness-95 active:scale-95 ${className}`}
      style={{ backgroundColor: "var(--primary)", ...style }}
      {...props}
    >
      {children}
    </button>
  );
}
