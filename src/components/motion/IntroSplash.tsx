"use client";

import { useEffect, useState } from "react";
import { MorphingText } from "./MorphingText";

/**
 * 첫 진입 스플래시 — "Choojoohee" ↔ "Portfolio" 모핑만 보여준 뒤 메인으로.
 * 새로고침/첫 로드마다 재생.
 */
export default function IntroSplash({ onDone }: { onDone: () => void }) {
  const [out, setOut] = useState(false);

  useEffect(() => {
    // Choojoohee → Portfolio 까지만 보여주고 바로 메인으로 (빠르게)
    const t1 = setTimeout(() => setOut(true), 2200);
    const t2 = setTimeout(onDone, 2700);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [onDone]);

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center px-6 transition-opacity duration-700 ${
        out ? "opacity-0" : "opacity-100"
      }`}
      style={{ backgroundColor: "#F3F3F3" }}
    >
      <MorphingText
        texts={["Choojoohee", "Portfolio"]}
        className="h-40 max-w-none text-[14vw] font-bold text-neutral-900 md:h-48 md:text-[8rem] lg:text-[8rem]"
      />
    </div>
  );
}
