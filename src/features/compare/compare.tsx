"use client";

import { Sparkles } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useOptimistic, useRef, useState, useTransition } from "react";
import { container } from "@/components/shared/section";
import { Button } from "@/components/ui/button";
import { huedStyle } from "@/features/products/product-card";
import { compareHref, useCompare, type Compared } from "@/features/products/use-compare";
import { MAX_COMPARED } from "@/lib/compare";
import type { Product, ProductDetail } from "@/lib/types";
import { cn } from "@/lib/utils";
import { AddProduct, QuickAdd } from "./add-product";
import { Lines } from "./lines";
import { Podium } from "./podium";

export interface ReadySet {
  slug: string;
  name: string;
  products: Product[];
}
interface CompareProps {
  /** The products in the address of the page. */
  products: (ProductDetail & { related: Product[] })[];
  asked: string[];
  /** Three of a type, for when there is nothing to compare yet. */
  sets: ReadySet[];
}
type Change = { off: string } | { on: Compared } | { all: true };

const slugsOf = (list: { slug: string }[]) => list.map(({ slug }) => slug).join();

export function Compare({ products, asked, sets }: CompareProps) {
  const router = useRouter();
  const { items, ready, fill } = useCompare();
  const [adding, setAdding] = useState(false);
  /** The key that opened the window. The focus goes back to it. */
  const opener = useRef<Element | null>(null);
  const blocks = useRef<HTMLOListElement>(null);
  const focus = (element: Element | null) => (element instanceof HTMLElement && element.isConnected ? element : blocks.current)?.focus({ preventScroll: true });
  const [busy, start] = useTransition();
  // The blocks answer at once, and the server follows.
  const [now, act] = useOptimistic({ list: products, coming: null as Compared | null }, (state, change: Change) =>
    "off" in change ? { ...state, list: state.list.filter(({ slug }) => slug !== change.off) } : "on" in change ? { ...state, coming: change.on } : state,
  );
  const { list, coming } = now;

  const go = (next: Compared[], change: Change) => {
    fill(next);
    start(() => {
      act(change);
      router.replace(compareHref(next), { scroll: false });
    });
  };
  const open = () => {
    if (busy) return;
    opener.current = document.activeElement;
    setAdding(true);
  };
  const add = (product: Product) => {
    setAdding(false);
    go([...list, product], { on: product });
  };

  const remove = (slug: string) => {
    go(list.filter((product) => product.slug !== slug), { off: slug });
    // Its own key is gone with it.
    focus(null);
  };

  // Without products in the address, the page shows what was picked before.
  const picked = compareHref(items);
  const empty = asked.length === 0 && items.length > 0;
  useEffect(() => {
    if (empty && !busy) router.replace(picked, { scroll: false });
  }, [empty, busy, picked, router]);
  // A link from somebody else fills an empty list, and leaves another list alone. What is no longer for sale leaves the list.
  const mine = slugsOf(items) === asked.join();
  const stale = ready && !busy && (items.length ? mine && items.length > products.length : products.length > 0);
  useEffect(() => {
    if (stale) fill(products);
  }, [stale, fill, products]);

  const lost = asked.length - products.length;
  const related = list.length === 1 && !coming ? list[0]!.related.slice(0, 3) : [];

  return (
    <section className="relative overflow-x-clip pb-20">
      <div className={cn(container, "pt-8 sm:pt-10")}>
        {lost > 0 && !busy && (
          <p role="status" className="mx-auto mb-8 w-fit rounded-2xl border-[2.5px] border-outline bg-[#ffe2a0] px-4 py-2 text-center font-semibold">
            {lost === 1 ? "One product is" : `${lost} products are`} no longer for sale, so {lost === 1 ? "it isn't" : "they aren't"} here.
          </p>
        )}
        <Podium products={list} coming={coming} busy={busy} blocks={blocks} onAdd={open} onRemove={remove} />

        {list.length > 1 && (
          <div className="mt-16 sm:mt-24">
            <Lines products={list} />
          </div>
        )}
        {related.length > 0 && (
          <div className="mt-16 sm:mt-20">
            <h2 className="text-center text-[clamp(1.7rem,4vw,2.6rem)] leading-tight font-bold text-balance">Put one of these next to it</h2>
            <ul className="mt-6 grid gap-3 sm:mt-8 lg:grid-cols-3 lg:gap-5">
              {related.map((product) => (
                <li key={product.id}>
                  <QuickAdd product={product} disabled={busy} onAdd={add} className="h-full" />
                </li>
              ))}
            </ul>
          </div>
        )}
        {list.length === 0 && !coming && (
          <>
            {sets.length > 0 && (
              <div className="mt-16 sm:mt-24">
                <h2 className="text-center text-[clamp(2rem,5vw,3.6rem)] leading-[1.03] font-bold text-balance">Or start with three of a kind</h2>
                <ul className="mt-8 flex flex-wrap justify-center gap-x-3.5 gap-y-5 sm:mt-10 sm:gap-6">
                  {sets.map((set) => (
                    <li key={set.slug} className="w-[calc((100%-0.875rem)/2)] sm:w-[calc((100%-3rem)/3)] lg:w-[calc((100%-4.5rem)/4)]">
                      <button type="button" disabled={busy} onClick={() => go(set.products, { all: true })} className="group block w-full text-center">
                        <span aria-hidden className="relative mx-auto grid max-w-60 grid-cols-[1fr_1.5fr_1fr] items-end">
                          {[1, 0, 2].map((i, at) => {
                            const product = set.products[i];
                            return product ? (
                              <span
                                key={product.id}
                                style={huedStyle(product.hue)}
                                className={cn(
                                  "hued relative block aspect-[4/3] overflow-hidden rounded-lg border-[2.5px] border-outline transition-transform duration-300 ease-out sm:rounded-xl sm:border-[3px]",
                                  at === 0 && "-mr-[45%] origin-bottom-right -rotate-6 group-hover:-translate-x-[14%] group-hover:-rotate-10",
                                  at === 1 && "z-10 group-hover:-translate-y-1.5",
                                  at === 2 && "-ml-[45%] origin-bottom-left rotate-6 group-hover:translate-x-[14%] group-hover:rotate-10",
                                )}
                              >
                                <Image src={product.thumbnail} alt="" fill sizes="180px" className="object-cover" />
                              </span>
                            ) : (
                              <span key={at} />
                            );
                          })}
                        </span>
                        <span className="mt-4 inline-block rounded-full border-[2.5px] border-outline bg-[#fffaf0] px-3 py-1.5 text-[0.9rem] leading-tight font-bold transition-colors group-hover:bg-[#ffc85c] sm:px-4.5 sm:py-2 sm:text-lg">{set.name}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <div className="mt-14 flex flex-wrap items-center justify-center gap-x-5 gap-y-4 text-center sm:mt-20">
              <p className="text-lg font-semibold">Not sure what to look for?</p>
              <Button asChild variant="outline">
                <Link href="/finder">
                  <Sparkles /> Ask Tube
                </Link>
              </Button>
            </div>
          </>
        )}
      </div>
      <AddProduct open={adding && list.length < MAX_COMPARED} onOpenChange={setAdding} onClosed={() => focus(opener.current)} taken={list.map(({ slug }) => slug)} near={list[0]?.category} onAdd={add} />
    </section>
  );
}
