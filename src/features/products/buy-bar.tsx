"use client";

import { ArrowDownToLine, Check, ShoppingBag } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Price } from "@/components/shared/price";
import { Button } from "@/components/ui/button";
import type { Product } from "@/lib/types";
import { cn } from "@/lib/utils";
import { useBuy } from "./use-buy";
import { useCompare } from "./use-compare";

/** The price and "Buy now" stay within reach while you read, until the end of the product (`#till-end`). It leaves when the keys of the till are in view. On phones it is there before them too. */
export function BuyBar({ product }: { product: Product }) {
  const { state, waiting, checkout, inCart, busy, add } = useBuy(product);
  const { items } = useCompare();
  const [show, setShow] = useState(false);

  useEffect(() => {
    const marks = ["till-keys", "till-end"].map((id) => document.getElementById(id)!);
    const passed = [false, false];
    const phone = matchMedia("(max-width: 63.99rem)");
    const watch = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting, boundingClientRect } of entries) {
        const above = boundingClientRect.top < 0;
        if (target === marks[0]) passed[0] = !isIntersecting && (above || phone.matches);
        else passed[1] = isIntersecting || above;
      }
      setShow(passed[0]! && !passed[1]);
    });
    marks.forEach((mark) => watch.observe(mark));
    return () => watch.disconnect();
  }, []);

  return (
    <AnimatePresence>
      {show && (state === "open" || state === "owned") && (
        <motion.aside
          aria-label={`Buy ${product.name}`}
          initial={{ y: 130 }}
          animate={{ y: 0 }}
          exit={{ y: 130 }}
          transition={{ duration: 0.3, ease: [0.2, 0.7, 0.2, 1] }}
          className={cn("sticker fixed inset-x-3 z-30 mx-auto flex max-w-2xl items-center gap-3 rounded-[1.3rem] bg-surface p-2.5 max-[24rem]:pl-4 sm:gap-4", items.length ? "bottom-20.5 sm:bottom-24" : "bottom-3")}
        >
          <Image src={product.thumbnail} alt="" width={72} height={54} className="h-12 w-16 shrink-0 rounded-lg border-[2.5px] border-outline object-cover max-[24rem]:hidden" />
          <div className="min-w-0 flex-1 leading-tight">
            <p className="line-clamp-2 font-bold max-sm:text-sm max-sm:leading-tight sm:truncate">{product.name}</p>
            <Price price={product.price} className="text-lg max-sm:[&_s]:hidden" />
          </div>
          {state === "owned" ? (
            <Button asChild>
              <Link href="/dashboard/buyer/downloads">
                <ArrowDownToLine /> Download
              </Link>
            </Button>
          ) : (
            <>
              {inCart ? (
                <Button asChild variant="outline" size="icon" aria-label="In your cart">
                  <Link href="/cart">
                    <Check />
                  </Link>
                </Button>
              ) : (
                <Button variant="outline" size="icon" aria-label="Add to cart" disabled={busy || waiting} className={cn(waiting && "disabled:opacity-100")} onClick={add}>
                  <ShoppingBag />
                </Button>
              )}
              <Button asChild className="max-sm:px-4">
                <Link href={checkout}>Buy now</Link>
              </Button>
            </>
          )}
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
