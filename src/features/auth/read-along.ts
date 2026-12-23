import type { SyntheticEvent } from "react";

/** The friend at the door reads what you type: this says how far the line is, from 0 to 1. See art/door.tsx. */
export function readAlong({ target }: SyntheticEvent) {
  if (!(target instanceof HTMLInputElement)) return;
  target.closest<HTMLElement>(".door")?.style.setProperty("--read", String(Math.min(1, target.value.length / 26)));
}
