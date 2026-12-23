"use client";

import { ArrowDownToLine, Check, ExternalLink, Loader2, Share2, ShoppingBag } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { toast } from "sonner";
import { receiptImage } from "@/components/art/patterns";
import { Coins, Crank, TillFace } from "@/components/art/till";
import { Price } from "@/components/shared/price";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import type { ProductDetail } from "@/lib/types";
import { cn } from "@/lib/utils";
import { CompareButton, WishlistButton } from "./card-actions";
import { useBuy } from "./use-buy";

const roundKey = "h-12 w-12 max-sm:flex-1 border-[2.5px] border-outline bg-[#fffaf0] shadow-none hover:bg-[#ffe9bd] [&_svg]:size-5";

function ShareButton({ name }: { name: string }) {
  const share = async () => {
    const url = window.location.origin + window.location.pathname;
    if (navigator.share && matchMedia("(pointer: coarse)").matches) return navigator.share({ title: name, url }).catch(() => undefined);
    await navigator.clipboard.writeText(url).then(
      () => toast.success("Link copied"),
      () => toast.error("The link couldn't be copied. Copy it from the address bar."),
    );
  };
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button variant="ghost" size="icon" aria-label={`Share: ${name}`} className={roundKey} onClick={share}>
          <Share2 />
        </Button>
      </TooltipTrigger>
      <TooltipContent>Share</TooltipContent>
    </Tooltip>
  );
}

/** The big keys: what this visitor can do with the product. */
function Keys({ product }: { product: ProductDetail }) {
  const { state, waiting, checkout, inCart, busy, add } = useBuy(product);
  return (
    <div className="grid gap-3.5">
      {state === "admin" ? (
        <p className="px-1 text-center">Admin accounts manage the shop and can&apos;t buy products.</p>
      ) : state === "owned" ? (
        <Button asChild size="lg" className="h-14 text-lg" data-buy>
          <Link href="/dashboard/buyer/downloads">
            <ArrowDownToLine /> Go to your download
          </Link>
        </Button>
      ) : (
        <Button asChild size="lg" className="h-14 text-lg" data-buy>
          <Link href={checkout}>Buy now</Link>
        </Button>
      )}
      <div className="flex items-center justify-center gap-x-2 gap-y-3.5 max-sm:flex-wrap">
        {state === "owned" && (
          <p className="flex items-center max-sm:basis-full max-sm:justify-center sm:mr-auto gap-1.5 pl-1 text-[0.95rem] font-semibold text-success">
            <Check className="size-5" /> You own this
          </p>
        )}
        {state === "open" &&
          (inCart ? (
            <Button asChild variant="outline" className="h-12 flex-1 px-3 text-base max-sm:basis-full sm:mr-1">
              <Link href="/cart">
                <Check /> In your cart
              </Link>
            </Button>
          ) : (
            <Button variant="outline" className={cn("h-12 flex-1 px-3 text-base max-sm:basis-full sm:mr-1", waiting && "disabled:opacity-100")} disabled={busy || waiting} onClick={add}>
              {busy ? <Loader2 className="animate-spin" /> : <ShoppingBag />} Add to cart
            </Button>
          ))}
        <WishlistButton product={product} className={roundKey} />
        <CompareButton product={product} className={roundKey} />
        <ShareButton name={product.name} />
      </div>
      {product.demoUrl && (
        <a href={product.demoUrl} target="_blank" rel="noreferrer nofollow" className="mx-auto inline-flex items-center gap-1.5 font-semibold underline underline-offset-4">
          See a live demo <ExternalLink className="size-4" />
        </a>
      )}
    </div>
  );
}

/** The till on the counter. It prints a receipt with what you're looking at (`children`). The drawer opens when you're about to buy. */
export function Till({ product, children }: { product: ProductDetail; children: ReactNode }) {
  return (
    <div data-turn="" className="till relative">
      <div className="relative mx-5 -mb-3 overflow-hidden pb-3 sm:mx-7">
        <div className="motion-safe:animate-[print_900ms_steps(10)_backwards]">
          <div aria-hidden className="h-3.5" style={{ background: `${receiptImage} 0 -1px / 22px 16px round no-repeat` }} />
          <div className="border-x-[3px] border-outline bg-[#fffaf0] px-5 pt-3 pb-8 sm:px-6">{children}</div>
        </div>
      </div>
      <Crank className="absolute top-auto -right-[2.1rem] bottom-32 w-11 origin-[4%_86%] transition-transform duration-500 ease-[cubic-bezier(0.3,1.5,0.5,1)] buy:rotate-[44deg] max-sm:hidden" />
      <div className="relative z-10 rounded-t-[1.9rem] rounded-b-lg border-[3px] border-outline bg-linear-to-b from-[oklch(0.88_0.1_var(--h))] to-[oklch(0.76_0.155_var(--h))] p-3.5 sm:p-4.5">
        <div className="relative flex min-h-19 items-center gap-3 overflow-hidden rounded-[1.1rem] border-[3px] border-outline bg-[#ffeec2] px-3.5 py-2 shadow-[inset_0_6px_0_rgb(46_44_47/0.12)]">
          <span aria-hidden className="absolute inset-y-0 right-[16%] w-9 -skew-x-12 bg-white/45" />
          <TillFace className="h-12 w-[3.9rem] shrink-0" />
          <Price price={product.price} className="relative ml-auto text-right text-[2.1rem] leading-[1.1] max-[24rem]:text-[1.75rem] [&>span]:flex-wrap [&>span]:justify-end [&>span]:gap-y-0" />
        </div>
        <div id="till-keys" className="mt-3.5 rounded-[1.3rem] border-[3px] border-outline bg-[#f4e8d0] p-3.5 sm:p-4">
          <Keys product={product} />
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
