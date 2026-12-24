"use client";

import { Logo } from "@/components/brand/logo";
import { container } from "@/components/shared/section";
import { Broken, type BrokenProps } from "@/features/notices/broken";

/** For what breaks outside of the shop and the dashboard, where there is no menu. */
export default function ErrorPage(props: BrokenProps) {
  return (
    <main className="night min-h-svh bg-stage">
      <div className={`${container} flex h-18 items-center`}>
        <Logo />
      </div>
      <Broken {...props} />
    </main>
  );
}
