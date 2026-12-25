"use client";

import { Check, Link2, Minus } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState, type CSSProperties, type ReactNode } from "react";
import { toast } from "sonner";
import { Price } from "@/components/shared/price";
import { Rating } from "@/components/shared/rating";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { formatDate, formatSize } from "@/lib/format";
import type { ProductDetail } from "@/lib/types";
import { cn } from "@/lib/utils";
import { asks, places } from "./podium";

interface Line {
  name: string;
  show: (product: ProductDetail, all: ProductDetail[]) => ReactNode;
  /** What makes two products the same in this line. */
  same: (product: ProductDetail) => unknown;
  /** The best one gets a label. `ask`: which question of the podium it belongs to. */
  best?: { ask: number; label: string };
  /** No use when none of them has it. */
  only?: (product: ProductDetail) => boolean;
}

/** The programs of all products in one order, so the same one is at the same place in every column. */
function Programs({ product, all }: { product: ProductDetail; all: ProductDetail[] }) {
  if (!product.software.length) return "Any program that opens the file";
  const every = [...new Set(all.flatMap(({ software }) => software))];
  const shared = (name: string) => all.filter(({ software }) => software.includes(name)).length;
  return (
    <ul className="grid gap-1.5">
      {every
        .sort((a, b) => shared(b) - shared(a))
        .map((name) => {
          const has = product.software.includes(name);
          return (
            <li key={name} className={cn("flex items-start gap-1.5 leading-snug sm:gap-2", !has && "font-normal text-dim")}>
              <span className={cn("mt-0.5 grid size-4.5 shrink-0 place-items-center rounded-full border-2 border-outline sm:size-5", has ? "bg-[#cbdc5d]" : "border-ink/30")}>
                {has ? <Check aria-hidden className="size-3 stroke-4" /> : <Minus aria-hidden className="size-2.5 stroke-4 text-ink/40" />}
              </span>
              <span className="min-w-0">
                {!has && <span className="sr-only">Not </span>}
                {name}
              </span>
            </li>
          );
        })}
    </ul>
  );
}

const lines: Line[] = [
  { name: "In a few words", show: (p) => <span className="font-normal">{p.shortDescription}</span>, same: (p) => p.shortDescription },
  { name: "Price", show: (p) => <Price price={p.price} className="text-[1.05rem] max-sm:*:flex-wrap max-sm:*:gap-y-0 sm:text-2xl" />, same: (p) => p.price.USD.final, best: { ask: 0, label: "Lowest" } },
  { name: "Reviews", show: (p) => <Rating {...p.rating} className="max-sm:whitespace-normal sm:text-lg" />, same: (p) => `${p.rating.average} ${p.rating.count}`, best: { ask: 1, label: "Best" } },
  { name: "Sold so far", show: (p) => p.totalSales.toLocaleString("en"), same: (p) => p.totalSales, best: { ask: 2, label: "Most" } },
  { name: "What it is", show: (p) => p.category.name, same: (p) => p.category.slug },
  { name: "What you get", show: (p) => `${p.file.type}, ${formatSize(p.file.size)}`, same: (p) => `${p.file.type} ${formatSize(p.file.size)}` },
  { name: "Works with", show: (product, all) => <Programs product={product} all={all} />, same: (p) => [...p.software].sort().join() },
  { name: "Good for", show: (p) => p.tags.slice(0, 5).join(", ") || "Not given", same: (p) => [...p.tags].sort().join() },
  {
    name: "Live demo",
    show: (p) =>
      p.demoUrl ? (
        <a href={p.demoUrl} target="_blank" rel="noopener noreferrer" className="brush">
          Open it
        </a>
      ) : (
        <span className="font-normal text-dim">None</span>
      ),
    same: (p) => Boolean(p.demoUrl),
    only: (p) => Boolean(p.demoUrl),
  },
  { name: "Last updated", show: (p) => formatDate(p.updatedAt), same: (p) => formatDate(p.updatedAt), best: { ask: 3, label: "Newest" } },
  {
    name: "Sold by",
    show: (p) => (
      <Link href={`/sellers/${p.seller.slug}`} className="-my-1 inline-block py-1">
        <span className="brush">{p.seller.name}</span>
      </Link>
    ),
    same: (p) => p.seller.slug,
  },
];

const row = "max-sm:grid max-sm:grid-cols-[repeat(var(--count),minmax(0,1fr))] max-sm:gap-x-2.5 max-sm:px-3";
const cell = "align-top font-semibold max-sm:pb-3.5 max-sm:text-[clamp(0.74rem,3.45vw,0.95rem)] max-sm:leading-snug max-sm:break-words sm:px-4 sm:py-4.5";

/** Every detail in a line of its own. On a phone the products stay next to each other, and the name of a line goes above it. */
export function Lines({ products }: { products: ProductDetail[] }) {
  const [differ, setDiffer] = useState(false);
  const shown = lines.filter(({ only, same }) => (!only || products.some(only)) && !(differ && new Set(products.map(same)).size === 1));

  const share = async () => {
    try {
      await navigator.clipboard.writeText(location.href);
      toast.success("Link copied. Whoever opens it sees the same products.");
    } catch {
      toast.error("Your browser didn't let us copy it. You can copy the address of this page.");
    }
  };

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4">
        <h2 className="text-[clamp(2rem,5vw,3.6rem)] leading-none font-bold">Line by line</h2>
        <div className="flex items-center gap-x-6 max-sm:w-full max-sm:justify-between">
          <label className="flex min-h-11 cursor-pointer items-center gap-3 font-semibold">
            <Switch checked={differ} onCheckedChange={setDiffer} />
            Only what&apos;s different
          </label>
          <Button variant="outline" onClick={share} className="max-sm:size-11 max-sm:px-0">
            <Link2 className="max-sm:size-5" /> <span className="max-sm:sr-only">Copy link</span>
          </Button>
        </div>
      </div>

      <div className="sticker mt-6 rounded-[1.6rem] bg-[#fffaf0] sm:mt-8 sm:rounded-[2rem]">
        {/* While the names stay on top, their yellow reaches up behind the floating menu, so no lines pass by there. The clip keeps it inside the card. */}
        <div className="[clip-path:inset(0_round_1.41rem)] sm:[clip-path:inset(0_round_1.81rem)]">
          <table style={{ "--count": products.length } as CSSProperties} className="w-full table-fixed border-separate border-spacing-0 text-left max-sm:block">
            <thead className="sticky top-18 z-10 before:absolute before:inset-0 before:-top-18 before:-z-1 before:bg-[#ffe2a0] max-sm:block">
              <tr className={cn(row, "max-sm:rounded-t-[1.4rem] max-sm:border-b-[3px] max-sm:border-outline max-sm:bg-[#ffe2a0]")}>
                <td className="w-[19%] rounded-tl-[1.8rem] border-b-[3px] border-outline bg-[#ffe2a0] max-sm:hidden" />
                {products.map((product) => (
                  <th key={product.id} scope="col" className="py-2.5 align-middle font-normal sm:border-b-[3px] sm:border-outline sm:bg-[#ffe2a0] sm:px-4 sm:py-3 sm:last:rounded-tr-[1.8rem]">
                    <Link href={`/products/${product.slug}`} className="flex gap-3 max-lg:flex-col max-lg:gap-1.5 lg:items-center">
                      <Image src={product.thumbnail} alt="" width={76} height={57} className="aspect-[4/3] w-13 shrink-0 rounded-lg border-[2.5px] border-outline object-cover sm:w-17" />
                      <span className="brush-room line-clamp-3 text-[clamp(0.74rem,3.4vw,0.95rem)] leading-tight font-bold sm:line-clamp-2 sm:text-lg sm:leading-tight">
                        <span className="brush-hover">{product.name}</span>
                      </span>
                    </Link>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="max-sm:block">
              {shown.map(({ name, show, best }, i) => {
                const place = best && places(asks[best.ask]!, products);
                // Only one can be the best one.
                const alone = place && place.filter((one) => one === 1).length === 1;
                const line = i > 0 && "sm:border-t-2 sm:border-outline/12";
                return (
                  <tr key={name} className={cn(row, i > 0 && "max-sm:border-t-2 max-sm:border-outline/12")}>
                    <th scope="row" className={cn("align-top font-medium text-dim max-sm:col-span-full max-sm:pt-3 max-sm:pb-1 max-sm:text-sm sm:py-4.5 sm:pl-6", line)}>
                      {name}
                    </th>
                    {products.map((product, at) => (
                      <td key={product.id} className={cn(cell, line)}>
                        <span className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
                          <span className="min-w-0 max-w-full">{show(product, products)}</span>
                          {alone && place[at] === 1 && <span className="rounded-full border-2 border-outline bg-[#ffc85c] px-2 text-[0.75rem] leading-[1.35rem] font-bold sm:px-2.5 sm:text-sm sm:leading-6">{best.label}</span>}
                        </span>
                      </td>
                    ))}
                  </tr>
                );
              })}
              <tr className={cn(row, "max-sm:border-t-2 max-sm:border-outline/12")}>
                <td className="border-t-2 border-outline/12 max-sm:hidden" />
                {products.map((product) => (
                  <td key={product.id} className="py-4 pl-1 sm:border-t-2 sm:border-outline/12 sm:px-4 sm:py-5">
                    <Button asChild className="max-sm:h-10 max-sm:w-full max-sm:px-0">
                      <Link href={`/products/${product.slug}`} aria-label={`View details of ${product.name}`}>
                        <span>
                          View<span className="max-sm:hidden"> details</span>
                        </span>
                      </Link>
                    </Button>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
