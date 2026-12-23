import Image from "next/image";
import Link from "next/link";
import { Flap } from "@/components/art/till";
import { formatMoney } from "@/components/shared/price";
import { huedStyle } from "@/features/products/product-card";
import { cn } from "@/lib/utils";
import type { Quote } from "./summary";

/** How wide the pictures are when there are 1, 2, 3, 4 or 5 of them, and how far they lean. */
const widths = ["w-[58%]", "w-[48%]", "w-[37%]", "w-[29%]", "w-[24.5%]"];
const leans = [[0], [-4, 4], [-6, 1, 6], [-7, -2, 3, 7], [-8, -4, 0, 4, 8]];
const spare = [45, 350, 285, 230, 120];

/** Everything you're about to buy, packed in one box. The pictures look out of it and the label on the front lists them all. */
export function PackedBox({ quote, change }: { quote: Quote; change: boolean }) {
  const seen = quote.items.slice(0, 5);
  return (
    <section aria-labelledby="order" className="relative">
      <div aria-hidden className="relative -mb-6 flex items-end justify-center px-7 sm:px-9">
        {seen.map((item, index) => {
          const lean = leans[seen.length - 1]![index]!;
          return (
            <span
              key={item.id}
              className={cn("hued relative -mx-[3%] block shrink-0 origin-bottom motion-safe:animate-[pack_700ms_cubic-bezier(0.35,0.9,0.4,1)_backwards]", widths[seen.length - 1])}
              style={{ ...huedStyle(item.hue ?? spare[index]!), zIndex: 5 - Math.abs(index - (seen.length - 1) / 2), animationDelay: `${120 + index * 110}ms` }}
            >
              <span
                className="block rounded-t-[1.1rem] border-[3px] border-b-0 border-outline bg-linear-to-br from-[oklch(0.9_0.085_var(--h))] to-[oklch(0.76_0.15_var(--h))] p-1.5 pb-9 sm:p-2 sm:pb-9"
                style={{ transform: `translateY(${Math.abs(lean) * 1.6}px) rotate(${lean}deg)`, transformOrigin: "50% 100%" }}
              >
                <span className="relative block aspect-[4/3] overflow-hidden rounded-[0.75rem] border-[3px] border-outline bg-stage">
                  <Image src={item.thumbnail} alt="" fill sizes="(min-width: 640px) 260px, 50vw" className="object-cover" />
                </span>
              </span>
            </span>
          );
        })}
      </div>
      <div className="relative z-10 mx-5 [--flap:2.7rem] sm:mx-9 sm:[--flap:3.2rem]">
        <Flap className="absolute right-[calc(100%-var(--flap)*0.37)] bottom-[calc(100%-4px)] w-(--flap)" />
        <Flap className="absolute bottom-[calc(100%-4px)] left-[calc(100%-var(--flap)*0.37)] w-(--flap) -scale-x-100" />
        <div className="day relative rounded-b-lg border-[3px] border-char bg-surface px-4 pt-8 pb-2.5 text-ink sm:px-6">
          {/* Tape */}
          <span aria-hidden className="absolute -top-[3px] left-7 h-5 w-9 border-[3px] border-t-0 border-char bg-[#e3d9c6]" />
          <div className="flex items-baseline justify-between gap-3">
            <h2 id="order" className="font-groovy text-[1.7rem] leading-tight tracking-normal lg:max-xl:text-[1.3rem]">
              Your order
            </h2>
            {change && (
              <Link href="/cart" className="font-semibold underline underline-offset-4">
                Change
              </Link>
            )}
          </div>
          <ul className="mt-1.5">
            {quote.items.map((item) => (
              <li key={item.id} className="flex items-center justify-between gap-4 border-t-[2.5px] border-dotted border-char/30 py-2.5 first:border-t-0">
                <div className="min-w-0 leading-snug">
                  <h3 className="line-clamp-2 font-bold tracking-normal wrap-anywhere">{item.name}</h3>
                  <p className="truncate text-sm text-dim">by {item.sellerName}</p>
                </div>
                <p className="shrink-0 text-right leading-snug tabular-nums">
                  <span className="block font-bold">{formatMoney(item.final, quote.currency)}</span>
                  {item.final < item.list && (
                    <s className="text-sm text-dim">
                      <span className="sr-only">Was </span>
                      {formatMoney(item.list, quote.currency)}
                    </s>
                  )}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/** The box before we know what is in it. */
export const BoxWaiting = () => (
  <div className="relative">
    <div className="mx-auto -mb-6 h-40 w-3/5 animate-pulse rounded-t-2xl bg-cream/14" />
    <div className="relative mx-5 grid gap-4 rounded-b-lg border-[3px] border-char bg-[#fffaf0] px-6 pt-8 pb-6 sm:mx-9">
      {["w-2/5", "w-full", "w-4/5"].map((wide) => (
        <span key={wide} className={cn("h-5 animate-pulse rounded-full bg-char/12", wide)} />
      ))}
    </div>
  </div>
);
