"use client";

import { Broken, type BrokenProps } from "@/features/notices/broken";

export default function DashboardError(props: BrokenProps) {
  return <Broken {...props} inside />;
}
