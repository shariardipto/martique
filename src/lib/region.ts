"use client";

import { useSyncExternalStore } from "react";

export type Region = "BD" | "INTL";

/** Set by `src/proxy.ts` from the visitor's location. */
export const readRegion = (): Region =>
  /(?:^|; )region=INTL/.test(document.cookie) ? "INTL" : "BD";

const never = () => () => {};

export const useRegion = (): Region => useSyncExternalStore(never, readRegion, () => "BD");
