import type { ReactNode } from "react";
import { container } from "./section";

/** Legal and other reading pages. */
export function TextPage({ title, intro, updated, children }: { title: string; intro: string; updated?: string; children: ReactNode }) {
  return (
    <>
      <section className="night sky bg-stage py-12 sm:py-16">
        <div className={container}>
          <h1 className="max-w-3xl text-4xl leading-[1.05] font-extrabold sm:text-6xl">{title}</h1>
          <p className="mt-4 max-w-xl text-lg">{intro}</p>
          {updated && <p className="mt-4">Last updated {updated}</p>}
        </div>
      </section>
      <div className={container}>
        <div className="prose-plain max-w-[42rem] py-14 text-[1.0625rem] leading-relaxed">{children}</div>
      </div>
    </>
  );
}
