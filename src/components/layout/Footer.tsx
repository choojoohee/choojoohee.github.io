"use client";

import { explore } from "@/data/navigation";
import ExploreMenu from "@/components/layout/ExploreMenu";

export function Footer({ onOpen }: { onOpen: (label: string) => void }) {
  return (
    <footer className="px-8 sm:px-12 pb-8 pt-4">
      <p className="mb-3 text-[12px] uppercase tracking-[0.12em] text-neutral-400">
        Explore
      </p>
      <ExploreMenu items={explore} onOpen={onOpen} secondary="var(--secondary)" />
    </footer>
  );
}
