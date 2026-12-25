"use client";

import { useEffect } from "react";
import { BRAND_HUE, popBrush } from "./brush";

export { BRAND_HUE };

let current = BRAND_HUE;

/** Turns the whole site to a hue, going the short way round the colour wheel. */
export function setHue(hue: number) {
  current += ((((hue - current) % 360) + 540) % 360) - 180;
  const { style } = document.documentElement;
  style.setProperty("--h", String(current));
  style.setProperty("--brush", popBrush(current));
}

/** Put this in a page to give the whole site its colour, navbar and footer included. */
export function PageHue({ hue }: { hue: number }) {
  useEffect(() => {
    setHue(hue);
    return () => setHue(BRAND_HUE);
  }, [hue]);
  // Correct from the first paint, before any script runs.
  return <style>{`:root{--h:${Number(hue)};--brush:${popBrush(Number(hue))}}`}</style>;
}
