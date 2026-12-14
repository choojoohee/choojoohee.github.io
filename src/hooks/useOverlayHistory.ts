"use client";

import { useEffect } from "react";

export function useOverlayHistory(setActiveMenu: (menu: string | null) => void) {
  useEffect(() => {
    window.history.replaceState({ menu: null }, "");
    const onPop = (event: PopStateEvent) => {
      setActiveMenu((event.state && event.state.menu) ?? null);
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, [setActiveMenu]);
}
