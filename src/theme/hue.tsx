"use client";

import { useEffect } from "react";

export const BRAND_HUE = 195;

let current = BRAND_HUE;

/** Turns the whole site to a hue, going the short way round the colour wheel. */
export function setHue(hue: number) {
  current += ((((hue - current) % 360) + 540) % 360) - 180;
  document.documentElement.style.setProperty("--h", String(current));
}

/** Put this in a page to give the whole site its colour, navbar and footer included. */
export function PageHue({ hue }: { hue: number }) {
  useEffect(() => {
    setHue(hue);
    return () => setHue(BRAND_HUE);
  }, [hue]);
  // Correct from the first paint, before any script runs.
  return <style>{`:root{--h:${Number(hue)}}`}</style>;
}
