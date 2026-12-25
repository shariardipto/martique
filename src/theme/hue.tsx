"use client";

import { useEffect } from "react";
import { BRAND_HUE, popBrush } from "./brush";

export { BRAND_HUE };

/** Gives the whole site another colour. */
export function setHue(hue: number) {
  const { style } = document.documentElement;
  style.setProperty("--h", String(hue));
  style.setProperty("--brush", popBrush(hue));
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
