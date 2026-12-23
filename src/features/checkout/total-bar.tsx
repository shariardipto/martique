"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState, type ReactNode } from "react";
import { useCompare } from "@/features/products/use-compare";
import { cn } from "@/lib/utils";

/** On phones the till is below the products. Until its keys are in view, the total and the button are here. */
export function TotalBar({ total, note, children }: { total?: string; note: string; children: ReactNode }) {
  const { items } = useCompare();
  const [show, setShow] = useState(false);

  useEffect(() => {
    const keys = document.getElementById("till-keys");
    if (!keys) return;
    const watch = new IntersectionObserver(([entry]) => setShow(!entry!.isIntersecting && entry!.boundingClientRect.top > 0));
    watch.observe(keys);
    return () => watch.disconnect();
  }, []);

  return (
    <AnimatePresence>
      {show && total && (
        <motion.aside
          aria-label="Total"
          initial={{ y: 130 }}
          animate={{ y: 0 }}
          exit={{ y: 130 }}
          transition={{ duration: 0.3, ease: [0.2, 0.7, 0.2, 1] }}
          className={cn("sticker fixed inset-x-3 z-30 mx-auto flex max-w-2xl items-center gap-3 rounded-[1.3rem] bg-surface p-2.5 pl-4 lg:hidden", items.length ? "bottom-24" : "bottom-3")}
        >
          <p className="min-w-0 flex-1 leading-tight">
            <span className="block truncate text-sm text-dim">{note}</span>
            <span className="text-xl font-extrabold tabular-nums">{total}</span>
          </p>
          {children}
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
