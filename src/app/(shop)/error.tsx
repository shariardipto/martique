"use client";

import { Broken, type BrokenProps } from "@/features/notices/broken";

/** The menu and the footer stay, so there is always a way out. */
export default function ShopError(props: BrokenProps) {
  return <Broken {...props} />;
}
