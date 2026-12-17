"use client";

import { gnb } from "@/data/navigation";
import { profile } from "@/data/profile";

export function Gnb({
  onOpen,
  active,
}: {
  onOpen: (label: string) => void;
  active?: string | null;
}) {
  return (
    <header className="flex items-center justify-between px-8 sm:px-12 py-7">
      <a href="/" aria-label={profile.nameEn} className="inline-block">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={profile.logo} alt={profile.nameEn} className="h-6 w-auto select-none" />
      </a>
      <nav className="flex items-center gap-7 text-[15px]">
        {gnb.map((item) => {
          const on = item.label === active;
          return (
            <button
              key={item.label}
              type="button"
              onClick={() => onOpen(item.label)}
              aria-current={on ? "page" : undefined}
              className={
                on
                  ? "text-neutral-950"
                  : "text-neutral-500 transition-colors hover:text-neutral-900"
              }
            >
              {item.label}
            </button>
          );
        })}
      </nav>
    </header>
  );
}
