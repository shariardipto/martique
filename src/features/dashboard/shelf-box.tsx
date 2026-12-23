"use client";

import Image from "next/image";
import type { ReactNode } from "react";
import { huedStyle } from "@/features/products/product-card";
import { cn } from "@/lib/utils";
import { BRAND_HUE } from "@/theme/hue";

interface ShelfBoxProps {
  thumbnail: string;
  hue?: number | null;
  eager?: boolean;
  /** A sticker on the picture. */
  sticker?: ReactNode;
  className?: string;
  /** What is printed on the front of the box. */
  children: ReactNode;
}

/** A small box with a product in it, for a shelf or the counter of a dashboard. */
export function ShelfBox({ thumbnail, hue, eager, sticker, className, children }: ShelfBoxProps) {
  return (
    <div style={huedStyle(hue ?? BRAND_HUE)} className={cn("hued group flex h-full flex-col text-char", className)}>
      <div className="relative mx-2.5 origin-bottom rounded-t-[1.1rem] border-[3px] border-b-0 border-char bg-linear-to-br from-[oklch(0.9_0.085_var(--h))] to-[oklch(0.76_0.15_var(--h))] p-1.5 pb-3 transition-transform duration-300 ease-[cubic-bezier(0.3,1.6,0.5,1)] group-hover:-translate-y-1.5 group-hover:-rotate-2">
        <span className="relative block aspect-[4/3] overflow-hidden rounded-[0.75rem] border-[3px] border-char bg-stage">
          <Image src={thumbnail} alt="" fill loading={eager ? "eager" : "lazy"} sizes="(min-width: 640px) 260px, 60vw" className="object-cover" />
        </span>
        {sticker}
      </div>
      <div className="relative flex flex-1 flex-col overflow-hidden rounded-md rounded-b-xl border-[3px] border-char bg-[#fffaf0]">{children}</div>
    </div>
  );
}
