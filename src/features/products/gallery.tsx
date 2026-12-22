"use client";

import { Box } from "lucide-react";
import { motion } from "motion/react";
import Image from "next/image";
import { useState } from "react";
import { SingleObject } from "@/components/three/single-object";
import type { ProductDetail } from "@/lib/types";
import { cn } from "@/lib/utils";

/** Pictures first, and one more view: the product as a solid object that follows the pointer. */
export function Gallery({ product }: { product: ProductDetail }) {
  const pictures = [product.thumbnail, ...product.previews.filter((src) => src !== product.thumbnail)];
  const [view, setView] = useState(0);
  const solid = view === pictures.length;
  const tab = "relative aspect-[4/3] w-24 shrink-0 overflow-hidden rounded-md border-2 border-transparent transition-transform hover:-translate-y-0.5 aria-selected:border-ink sm:w-28";
  return (
    <div>
      <motion.div
        key={view}
        initial={{ opacity: 0.3, scale: 0.985 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.25 }}
        className="relative aspect-[4/3] overflow-hidden rounded-xl bg-stage-deep shadow-[0_8px_0_var(--stage-deep)]"
      >
        {solid ? (
          <SingleObject kind={product.object} hue={product.hue} className="absolute inset-0 bg-stage" />
        ) : (
          <Image
            src={pictures[view]!}
            alt={view === 0 ? product.name : `${product.name}, preview ${view}`}
            fill
            priority={view === 0}
            sizes="(min-width: 1024px) 760px, 95vw"
            className="object-cover"
          />
        )}
      </motion.div>
      <div role="tablist" aria-label="Product pictures" className="mt-6 flex gap-3 overflow-x-auto pb-1">
        {pictures.map((src, index) => (
          <button key={src} type="button" role="tab" aria-selected={view === index} aria-label={index ? `Preview ${index}` : "Main picture"} onClick={() => setView(index)} className={tab}>
            <Image src={src} alt="" fill sizes="112px" className="object-cover" />
          </button>
        ))}
        <button type="button" role="tab" aria-selected={solid} onClick={() => setView(pictures.length)} className={cn(tab, "grid place-items-center bg-ink/8 text-sm font-semibold")}>
          <span className="grid justify-items-center gap-1">
            <Box className="size-5" /> In 3D
          </span>
        </button>
      </div>
    </div>
  );
}
