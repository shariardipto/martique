import type { ReactNode } from "react";
import { Fold } from "@/components/art/people";
import { PageSky } from "./page-sky";
import { container } from "./section";

/** Legal and other reading pages. */
export function TextPage({ title, intro, updated, children }: { title: string; intro: string; updated?: string; children: ReactNode }) {
  return (
    <>
      <PageSky title={title} art={<Fold className="mx-auto w-60" />}>
        <p className="mt-5 max-w-xl text-lg font-medium">{intro}</p>
        {updated && <p className="mt-4">Last updated {updated}</p>}
      </PageSky>
      <div className={container}>
        <div className="prose-plain max-w-[42rem] pt-6 pb-16 text-[1.0625rem] leading-relaxed">{children}</div>
      </div>
    </>
  );
}
