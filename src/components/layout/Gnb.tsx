"use client";

import { gnb } from "@/data/navigation";
import { profile } from "@/data/profile";

export function Gnb({ onOpen }: { onOpen: (label: string) => void }) {
  return (
    <header className="flex items-center justify-between px-8 sm:px-12 py-7">
      <a href="/" aria-label={profile.nameEn} className="inline-block">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={profile.logo} alt={profile.nameEn} className="h-6 w-auto select-none" />
      </a>
      <nav className="flex items-center gap-7 text-[15px] text-neutral-500">
        {gnb.map((item) => (
          <button
            key={item.label}
            type="button"
            onClick={() => onOpen(item.label)}
            className="transition-colors hover:text-neutral-900"
          >
            {item.label}
          </button>
        ))}
      </nav>
    </header>
  );
}
