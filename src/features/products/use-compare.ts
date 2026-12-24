"use client";

import { useSyncExternalStore } from "react";
import { toast } from "sonner";
import { MAX_COMPARED } from "@/lib/compare";

export interface Compared {
  slug: string;
  name: string;
  thumbnail: string;
}
const KEY = "martique:compare";
const CHANGED = "martique:compare-changed";
const empty: Compared[] = [];
/** On the server, and until the page has read what the browser kept. */
const unread: Compared[] = [];
let saved: { text: string | null; list: Compared[] } = { text: null, list: empty };

/** Kept in the browser, so comparing works without an account. */
function read(): Compared[] {
  const text = localStorage.getItem(KEY);
  if (text === saved.text) return saved.list;
  try {
    const list: unknown = JSON.parse(text ?? "[]");
    saved = { text, list: Array.isArray(list) ? list.slice(0, MAX_COMPARED) : empty };
  } catch {
    saved = { text, list: empty };
  }
  return saved.list;
}
function write(list: Compared[]) {
  localStorage.setItem(KEY, JSON.stringify(list));
  window.dispatchEvent(new Event(CHANGED));
}
function subscribe(notify: () => void) {
  window.addEventListener(CHANGED, notify);
  window.addEventListener("storage", notify);
  return () => {
    window.removeEventListener(CHANGED, notify);
    window.removeEventListener("storage", notify);
  };
}

export const compareHref = (list: { slug: string }[]) => (list.length ? `/compare?items=${list.map(({ slug }) => slug).join(",")}` : "/compare");

export function useCompare() {
  const items = useSyncExternalStore(subscribe, read, () => unread);
  return {
    items,
    ready: items !== unread,
    has: (slug: string) => items.some((item) => item.slug === slug),
    clear: () => write([]),
    /** Another list instead of this one. */
    fill: (list: Compared[]) => write(list.slice(0, MAX_COMPARED).map(({ slug, name, thumbnail }) => ({ slug, name, thumbnail }))),
    toggle: ({ slug, name, thumbnail }: Compared) => {
      if (items.some((item) => item.slug === slug)) return write(items.filter((item) => item.slug !== slug));
      if (items.length === MAX_COMPARED) return void toast.info(`You can compare up to ${MAX_COMPARED} products. Remove one first.`);
      write([...items, { slug, name, thumbnail }]);
    },
  };
}
