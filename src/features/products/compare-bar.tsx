"use client";

import { X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { MAX_COMPARED } from "@/lib/compare";
import { cn } from "@/lib/utils";
import { compareHref, useCompare } from "./use-compare";

/** Slides in once something is chosen, and stays while the visitor keeps browsing. Below the buy bar of a product, a phone only has room for the keys. */
export function CompareBar() {
  const { items, toggle, clear } = useCompare();
  const path = usePathname();
  const low = path.startsWith("/products/");
  const show = items.length > 0 && !/^\/(compare|cart|checkout|login|register)/.test(path);
  return (
    <AnimatePresence>
      {show && (
        <motion.aside
          aria-label="Comparison"
          initial={{ y: 120 }}
          animate={{ y: 0 }}
          exit={{ y: 120 }}
          transition={{ duration: 0.28, ease: [0.2, 0.7, 0.2, 1] }}
          className={cn("sticker fixed inset-x-3 bottom-3 z-30 mx-auto flex h-18 max-w-xl items-center gap-3 rounded-[1.3rem] bg-[#ffe2a0] pr-3 pl-3.5 text-char sm:gap-4", low && "max-sm:left-auto max-sm:h-15 max-sm:pl-2.5")}
        >
          <ul className={cn("flex flex-1 gap-2.5 sm:gap-3", low && "max-sm:hidden")}>
            {items.map((item) => (
              <li key={item.slug} className="relative animate-in duration-300 zoom-in-75">
                <Image src={item.thumbnail} alt={item.name} width={72} height={54} className="h-11 w-14 rounded-lg max-[22rem]:w-12 border-[2.5px] border-outline object-cover sm:h-12 sm:w-16" />
                <button
                  type="button"
                  aria-label={`Remove ${item.name} from comparison`}
                  onClick={() => toggle(item)}
                  className="absolute -top-2.5 -right-2.5 grid size-6 place-items-center rounded-full border-2 border-outline bg-[#fffaf0] after:absolute after:-inset-1.5 hover:bg-[#ffc85c]"
                >
                  <X aria-hidden className="size-3 stroke-4" />
                </button>
              </li>
            ))}
            {/* The places that are still free. */}
            {Array.from({ length: MAX_COMPARED - items.length }, (_, i) => (
              <li key={`free-${i}`} aria-hidden className="h-11 w-14 rounded-lg max-[22rem]:w-12 border-[2.5px] border-dashed border-outline/35 max-[22rem]:hidden sm:h-12 sm:w-16" />
            ))}
          </ul>
          <button type="button" onClick={clear} className="min-h-11 px-1 text-sm font-semibold max-[24rem]:hidden">
            <span className="brush brush-ink">Clear</span>
          </button>
          <Button asChild size="sm" className="max-sm:px-3">
            <Link href={compareHref(items)}>Compare{items.length > 1 && ` ${items.length}`}</Link>
          </Button>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
