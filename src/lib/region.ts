"use client";

import { useSyncExternalStore } from "react";

export type Region = "BD" | "INTL";
const CHANGED = "martique:region";

export const readRegion = (): Region =>
  /(?:^|; )region=INTL/.test(document.cookie) ? "INTL" : "BD";

export function changeRegion(region: Region) {
  document.cookie = `region=${region}; path=/; max-age=31536000; samesite=lax`;
  document.documentElement.dataset.region = region;
  window.dispatchEvent(new Event(CHANGED));
}

export const useRegion = (): Region =>
  useSyncExternalStore(
    (notify) => {
      window.addEventListener(CHANGED, notify);
      return () => window.removeEventListener(CHANGED, notify);
    },
    readRegion,
    () => "BD",
  );
