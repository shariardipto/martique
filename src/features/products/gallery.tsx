"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { useState } from "react";
import type { ProductDetail } from "@/lib/types";

/** The pictures of a product, on a screen in its own colour. */
export function Gallery({ product }: { product: ProductDetail }) {
  const pictures = [product.thumbnail, ...product.previews.filter((src) => src !== product.thumbnail)];
  const [view, setView] = useState(0);
  const tab = "relative aspect-[4/3] w-24 shrink-0 overflow-hidden rounded-md border-2 border-transparent bg-[oklch(0.8_0.11_var(--h))] transition-transform hover:-translate-y-0.5 aria-selected:border-ink sm:w-28";
  return (
    <div>
      <motion.div
        key={view}
        initial={{ opacity: 0.3, scale: 0.985 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.25 }}
        className="relative aspect-[4/3] overflow-hidden rounded-xl bg-[oklch(0.8_0.11_var(--h))] sticker"
      >
        <Image
          src={pictures[view]!}
          alt={view === 0 ? product.name : `${product.name}, preview ${view}`}
          fill
          priority={view === 0}
          sizes="(min-width: 1024px) 760px, 95vw"
          className="object-cover"
        />
      </motion.div>
      <div role="tablist" aria-label="Product pictures" className="mt-6 flex gap-3 overflow-x-auto pb-1">
        {pictures.map((src, index) => (
          <button key={src} type="button" role="tab" aria-selected={view === index} aria-label={index ? `Preview ${index}` : "Main picture"} onClick={() => setView(index)} className={tab}>
            <Image src={src} alt="" fill sizes="112px" className="object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
}
