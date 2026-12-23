import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const Rail = () => <span className="w-6 border-x-[3px] border-char bg-[repeating-linear-gradient(#cbc2b3_0_18px,var(--char)_18px_21px)]" />;

interface TillColumnProps {
  /** Next to a long list the till starts at the top, and rides down to the counter on two rails while you scroll. `narrow`: only where the list has one column. */
  rides?: "narrow" | "always" | false;
  className?: string;
  children: ReactNode;
}

/** The place of the till: on the counter, right of everything. On phones it comes after the counter. */
export const TillColumn = ({ rides, className, children }: TillColumnProps) => (
  <div className={cn("relative mx-auto w-full max-w-md max-lg:pt-8 lg:row-start-1 lg:row-end-3 lg:-mb-2.5 lg:flex lg:max-w-none lg:flex-col lg:justify-end", className)}>
    {rides && (
      <div aria-hidden className={cn("absolute inset-x-[16%] top-32 bottom-2 flex justify-between max-lg:hidden", rides === "narrow" && "xl:hidden")}>
        <Rail />
        <Rail />
      </div>
    )}
    <div className={cn("lg:sticky lg:top-22 lg:pt-6", rides && "lg:mb-auto", rides === "narrow" && "xl:mb-0")}>{children}</div>
  </div>
);
