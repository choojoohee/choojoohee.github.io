"use client";

import { useEffect } from "react";

/**
 * URL 해시로 현재 위치를 표시/복원한다. (예: …/#about, …/#work)
 * - 딥링크·새로고침 시 해시를 읽어 해당 메뉴를 연다 (정적 호스팅 안전).
 * - 뒤로/앞으로 가기(popstate)와 해시 변경(hashchange)에 동기화.
 */
export function useOverlayHistory(
  setActiveMenu: (menu: string | null) => void,
  resolve: (slug: string) => string | null,
) {
  useEffect(() => {
    const read = () => {
      const slug = decodeURIComponent(window.location.hash.replace(/^#/, "")).trim();
      setActiveMenu(slug ? resolve(slug) : null);
    };
    read(); // 최초 진입 / 딥링크
    window.addEventListener("popstate", read);
    window.addEventListener("hashchange", read);
    return () => {
      window.removeEventListener("popstate", read);
      window.removeEventListener("hashchange", read);
    };
  }, [setActiveMenu, resolve]);
}
