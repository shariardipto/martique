import type { ReactNode } from "react";
import { CounterBack } from "@/components/shared/counter-back";
import { container } from "@/components/shared/section";
import { cn } from "@/lib/utils";

export const counted = (count: number) => `${count} ${count === 1 ? "product" : "products"}`;

/** A screen without products: words on the left, and somebody on the counter. */
export function BareCounter({ title, text, art, children }: { title: string; text: string; art: ReactNode; children: ReactNode }) {
  return (
    <section className="relative overflow-x-clip">
      <div className={cn(container, "relative grid lg:grid-cols-[1fr_1fr]")}>
        <CounterBack wood="h-16" />
        <div className="night relative col-start-1 row-start-1 pt-8 pb-8 max-lg:text-center sm:pt-12 lg:row-end-3 lg:self-center lg:pt-14 lg:pb-16">
          <h1 tabIndex={-1} className="text-[clamp(2.7rem,5vw,4.6rem)] leading-[0.98] outline-none">
            {title}
          </h1>
          <p className="mt-5 max-w-md text-lg font-medium max-lg:mx-auto">{text}</p>
          <div className="mt-7 flex flex-wrap gap-3 max-lg:justify-center">{children}</div>
        </div>
        <div className="relative col-start-1 row-start-2 mx-auto -mb-2 w-60 self-end sm:w-72 lg:col-start-2 lg:row-start-1 lg:row-end-3 lg:w-96 lg:pt-10">{art}</div>
      </div>
    </section>
  );
}
