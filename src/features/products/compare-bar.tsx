"use client";

import { X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useCompare } from "./use-compare";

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
          className={cn("fixed inset-x-3 bottom-3 z-30 mx-auto flex max-w-xl items-center gap-3 rounded-[1.3rem] bg-ink p-3 text-surface shadow-2xl", low && "max-sm:left-auto max-sm:p-2.5")}
        >
          <ul className={cn("flex flex-1 gap-2", low && "max-sm:hidden")}>
            {items.map((item) => (
              <li key={item.slug} className="relative">
                <Image src={item.thumbnail} alt={item.name} width={72} height={54} className="h-12 w-16 rounded-md object-cover" />
                <button
                  type="button"
                  aria-label={`Remove ${item.name} from comparison`}
                  onClick={() => toggle(item)}
                  className="absolute -top-2 -right-2 grid size-6 place-items-center rounded-full bg-surface text-ink"
                >
                  <X className="size-3.5" />
                </button>
              </li>
            ))}
          </ul>
          <button type="button" onClick={clear} className="min-h-9 px-2 text-sm underline underline-offset-4">
            Clear
          </button>
          <Button asChild size="sm" variant="outline" className="border-0">
            <Link href={`/compare?items=${items.map((item) => item.slug).join(",")}`}>
              {items.length < 2 ? "Add one more" : `Compare ${items.length}`}
            </Link>
          </Button>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
