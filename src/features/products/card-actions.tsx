"use client";

import { Heart, Scale } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import type { Product } from "@/lib/types";
import { cn } from "@/lib/utils";
import { useCompare } from "./use-compare";
import { useSaved, useShop } from "./use-shop";

const round = "bg-surface/92 shadow-sm backdrop-blur-sm hover:bg-surface @max-3xs:border-[2.5px] @max-3xs:border-outline @max-3xs:bg-surface @max-3xs:shadow-none";

export function WishlistButton({ product, className }: { product: Pick<Product, "id" | "name">; className?: string }) {
  const { wishlist, canShop } = useShop();
  const { toggle, busy } = useSaved("wishlist");
  if (!canShop) return null;
  const saved = wishlist.includes(product.id);
  const label = saved ? "Remove from wishlist" : "Save to wishlist";
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          variant="ghost"
          size="icon-sm"
          aria-label={`${label}: ${product.name}`}
          aria-pressed={saved}
          disabled={busy}
          className={cn(round, className)}
          onClick={() => toggle(product.id, !saved)}
        >
          <Heart className={saved ? "fill-danger text-danger" : undefined} />
        </Button>
      </TooltipTrigger>
      <TooltipContent>{label}</TooltipContent>
    </Tooltip>
  );
}

export function CompareButton({ product, className }: { product: Pick<Product, "slug" | "name" | "thumbnail">; className?: string }) {
  const { has, toggle } = useCompare();
  const chosen = has(product.slug);
  const label = chosen ? "Remove from comparison" : "Compare";
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          variant="ghost"
          size="icon-sm"
          aria-label={`${label}: ${product.name}`}
          aria-pressed={chosen}
          className={cn(round, chosen && "bg-ink text-surface hover:bg-ink hover:text-surface @max-3xs:bg-ink", className)}
          onClick={() => toggle(product)}
        >
          <Scale />
        </Button>
      </TooltipTrigger>
      <TooltipContent>{label}</TooltipContent>
    </Tooltip>
  );
}
