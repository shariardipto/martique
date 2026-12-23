import type { ReactNode } from "react";
import { receiptImage } from "@/components/art/patterns";
import { Coins, Crank, TillFace } from "@/components/art/till";
import { cn } from "@/lib/utils";

interface TillFrameProps {
  /** Printed on the paper that comes out of the top. */
  receipt: ReactNode;
  /** The till prints a new receipt when this changes. */
  print?: string | number;
  /** Right of the face, on the screen. */
  display: ReactNode;
  /** The panel with the keys. The key with `data-buy` makes the face happy, turns the lever and opens the drawer. */
  children: ReactNode;
  className?: string;
}

/** One line of a receipt: a name, dots, and an amount. It belongs in a `dl`. */
export const ReceiptLine = ({ name, children }: { name: ReactNode; children: ReactNode }) => (
  <div className="flex items-baseline gap-2">
    <dt className="min-w-0 truncate">{name}</dt>
    <span aria-hidden className="min-w-4 flex-1 border-b-[2.5px] border-dotted border-char/35" />
    <dd className="font-semibold tabular-nums">{children}</dd>
  </div>
);

/** The till of the shop. It stands on the counter of the product page, the cart and the checkout. */
export function TillFrame({ receipt, print, display, children, className }: TillFrameProps) {
  return (
    <div data-turn="" className={cn("till relative", className)}>
      <div className="relative mx-5 -mb-3 overflow-hidden pb-3 sm:mx-7">
        <div key={print} className="motion-safe:animate-[print_900ms_steps(10)_backwards]">
          <div aria-hidden className="h-3.5" style={{ background: `${receiptImage} 0 -1px / 22px 16px round no-repeat` }} />
          <div className="border-x-[3px] border-outline bg-[#fffaf0] px-5 pt-3 pb-8 sm:px-6">{receipt}</div>
        </div>
      </div>
      <Crank className="absolute top-auto -right-[2.1rem] bottom-32 w-11 origin-[4%_86%] transition-transform duration-500 ease-[cubic-bezier(0.3,1.5,0.5,1)] buy:rotate-[44deg] max-sm:hidden" />
      <div className="relative z-10 rounded-t-[1.9rem] rounded-b-lg border-[3px] border-outline bg-linear-to-b from-[oklch(0.88_0.1_var(--h))] to-[oklch(0.76_0.155_var(--h))] p-3.5 sm:p-4.5">
        <div className="relative flex min-h-19 items-center gap-3 overflow-hidden rounded-[1.1rem] border-[3px] border-outline bg-[#ffeec2] px-3.5 py-2 shadow-[inset_0_6px_0_rgb(46_44_47/0.12)]">
          <span aria-hidden className="absolute inset-y-0 right-[16%] w-9 -skew-x-12 bg-white/45" />
          <TillFace className="h-12 w-[3.9rem] shrink-0" />
          {display}
        </div>
        <div id="till-keys" className="mt-3.5 rounded-[1.3rem] border-[3px] border-outline bg-[#f4e8d0] p-3.5 sm:p-4">
          {children}
        </div>
      </div>
      <div aria-hidden className="relative -mx-1.5 -mt-1.5 h-12">
        <div className="absolute inset-x-3 top-0 bottom-1 bg-char" />
        <Coins className="absolute top-1 left-1/2 w-64 -translate-x-1/2" />
        <div className="absolute inset-0 grid place-items-center rounded-xl border-[3px] border-outline bg-[oklch(0.7_0.15_var(--h))] transition-transform duration-400 ease-[cubic-bezier(0.3,1.6,0.5,1)] buy:translate-y-6">
          <span className="h-3.5 w-24 rounded-full border-[3px] border-outline bg-[#efe8db]" />
        </div>
      </div>
    </div>
  );
}
