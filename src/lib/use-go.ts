"use client";

import { useRouter } from "next/navigation";
import { useCallback } from "react";

export const GOING = "martique:going";

/** Goes to another page of the shop from a script. Unlike the plain router it says so, and then "On its way" can turn up (see going.tsx). */
export function useGo() {
  const router = useRouter();
  return useCallback(
    (href: string) => {
      dispatchEvent(new CustomEvent(GOING, { detail: href }));
      router.push(href);
    },
    [router],
  );
}
