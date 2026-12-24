"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { Plus, Search } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { FoldSearching } from "@/components/art/people";
import { Price } from "@/components/shared/price";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { huedStyle } from "@/features/products/product-card";
import { api } from "@/lib/api";
import { messageOf } from "@/lib/forms";
import type { Page, Product } from "@/lib/types";
import { cn } from "@/lib/utils";

/** A product as one line, with a plus. */
export const QuickAdd = ({ product, disabled, onAdd, className }: { product: Product; disabled?: boolean; onAdd: (product: Product) => void; className?: string }) => (
  <button
    type="button"
    disabled={disabled}
    onClick={() => onAdd(product)}
    style={huedStyle(product.hue)}
    className={cn("hued group flex w-full items-center gap-3.5 rounded-2xl border-[2.5px] border-outline bg-[#fffaf0] p-2 pr-3 text-left transition-colors hover:bg-[#ffefc4] disabled:opacity-60", className)}
  >
    <Image src={product.thumbnail} alt="" width={96} height={72} className="aspect-[4/3] w-20 shrink-0 rounded-lg border-[2.5px] border-outline object-cover sm:w-22" />
    <span className="min-w-0 flex-1">
      <span className="line-clamp-2 leading-tight font-bold sm:text-lg sm:leading-tight">{product.name}</span>
      <span className="mt-1 flex flex-wrap gap-x-2 text-sm leading-snug text-dim">
        {product.category.name}
        <Price price={product.price} className="text-ink [&_s]:hidden" />
      </span>
    </span>
    <span aria-hidden className="grid size-9 shrink-0 place-items-center rounded-full border-[2.5px] border-outline bg-pop transition-transform duration-300 ease-[cubic-bezier(0.3,1.6,0.5,1)] group-hover:scale-110 group-hover:rotate-90">
      <Plus className="size-4.5 stroke-3" />
    </span>
  </button>
);

interface ShelfProps {
  /** Slugs that are there already. */
  taken: string[];
  /** The type of the first product. Things of one type are the easiest to compare. */
  near?: { slug: string; name: string };
  onAdd: (product: Product) => void;
}

/** The search field and what it finds. It is made anew every time the window opens, so it never starts with an old search. */
function Shelf({ taken, near, onAdd }: ShelfProps) {
  const [words, setWords] = useState("");
  const [search, setSearch] = useState("");
  const [all, setAll] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setSearch(words.trim()), 250);
    return () => clearTimeout(timer);
  }, [words]);

  const query = new URLSearchParams({ sort: "popular", limit: "24" });
  if (search) query.set("q", search);
  if (near && !all) query.set("category", near.slug);
  const path = `/products?${query}`;
  const found = useQuery({
    queryKey: ["add-to-comparison", path],
    queryFn: ({ signal }) => api<Page<Product>>(path, { guest: true, signal }),
    placeholderData: keepPreviousData,
    staleTime: 60_000,
  });
  const list = found.data?.data.filter(({ slug }) => !taken.includes(slug));

  return (
    <>
      <div className="border-b-[3px] border-outline bg-pop p-4 text-char sm:p-5">
        <DialogTitle className="pr-10 text-2xl leading-tight font-bold sm:text-3xl">Add a product</DialogTitle>
        <DialogDescription className="sr-only">Search for a product, or pick one from the list.</DialogDescription>
        <label className="mt-3.5 flex h-13 cursor-text items-center gap-3 rounded-full border-[3px] border-char bg-[#fffaf0] px-4 focus-within:ring-3 focus-within:ring-char/30">
          <Search aria-hidden className="size-5 shrink-0" />
          <input
            type="search"
            value={words}
            onChange={(event) => setWords(event.target.value)}
            maxLength={80}
            aria-label="Search products"
            placeholder="Search by name or software"
            className="min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-char/60"
          />
        </label>
      </div>
      {near && (
        <div className="flex flex-wrap gap-2 px-4 pt-4 sm:px-5">
          {[`Only ${near.name}`, "Everything"].map((label, i) => (
            <Button key={label} size="sm" variant="outline" aria-pressed={all === Boolean(i)} onClick={() => setAll(Boolean(i))} className="shadow-none aria-pressed:bg-[#ffc85c] hover:translate-0 hover:shadow-none">
              {label}
            </Button>
          ))}
        </div>
      )}
      <div data-lenis-prevent aria-busy={found.isFetching} className="min-h-72 flex-1 overflow-y-auto overscroll-contain p-4 sm:p-5">
        {found.isError ? (
          <div className="grid justify-items-start gap-3 rounded-2xl bg-danger-soft p-4 text-danger">
            <p className="font-semibold">{messageOf(found.error)}</p>
            <Button size="sm" variant="outline" onClick={() => found.refetch()}>
              Try again
            </Button>
          </div>
        ) : !list ? (
          <ul aria-label="Loading" className="grid gap-2.5">
            {[0, 1, 2, 3].map((i) => (
              <li key={i} className="h-21 animate-pulse rounded-2xl bg-soft" />
            ))}
          </ul>
        ) : list.length ? (
          <ul className={cn("grid gap-2.5 transition-opacity", found.isPlaceholderData && "opacity-50")}>
            {list.map((product) => (
              <li key={product.id}>
                <QuickAdd product={product} onAdd={onAdd} />
              </li>
            ))}
          </ul>
        ) : (
          <div className="grid justify-items-center gap-3 py-4 text-center">
            <FoldSearching className="w-36" />
            <p className="text-lg font-semibold">{search ? "Nothing here has that name." : "That's all we have of this type."}</p>
            {near && !all && (
              <Button size="sm" variant="outline" onClick={() => setAll(true)}>
                Look at everything
              </Button>
            )}
          </div>
        )}
      </div>
    </>
  );
}

/** The window to pick the next product. */
export const AddProduct = ({ open, onOpenChange, onClosed, ...shelf }: ShelfProps & { open: boolean; onOpenChange: (open: boolean) => void; onClosed: () => void }) => (
  <Dialog open={open} onOpenChange={onOpenChange}>
    <DialogContent
      onCloseAutoFocus={(event) => {
        event.preventDefault();
        onClosed();
      }}
      className="flex max-h-[min(44rem,88svh)] flex-col gap-0 overflow-hidden rounded-3xl bg-surface p-0 text-base sm:max-w-xl"
    >
      <Shelf {...shelf} />
    </DialogContent>
  </Dialog>
);
