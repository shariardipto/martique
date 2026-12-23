"use client";

import { ArrowDownToLine, Check, ExternalLink, Loader2, Share2, ShoppingBag } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { toast } from "sonner";
import { Price } from "@/components/shared/price";
import { TillFrame } from "@/components/shared/till-frame";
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

/** The till on the counter. Its receipt says what you're looking at (`children`). The drawer opens when you're about to buy. */
export function Till({ product, children }: { product: ProductDetail; children: ReactNode }) {
  return (
    <TillFrame
      receipt={children}
      display={<Price price={product.price} className="relative ml-auto text-right text-[2.1rem] leading-[1.1] max-[24rem]:text-[1.75rem] [&>span]:flex-wrap [&>span]:justify-end [&>span]:gap-y-0" />}
    >
      <Keys product={product} />
    </TillFrame>
  );
}
