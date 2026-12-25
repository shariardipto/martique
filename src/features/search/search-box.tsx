"use client";

import { useQuery } from "@tanstack/react-query";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useId, useState, type FormEvent, type KeyboardEvent } from "react";
import { ProductArt } from "@/components/art/objects";
import { Price } from "@/components/shared/price";
import { Skeleton } from "@/components/ui/skeleton";
import { api } from "@/lib/api";
import { assetTypes, type AssetType } from "@/lib/catalog";
import type { Page, Product } from "@/lib/types";
import { cn } from "@/lib/utils";
import { huedStyle } from "@/features/products/product-card";

const SHOWN = 4;

/** The words, once somebody stops typing for a moment. */
function useSettled(value: string) {
  const [settled, setSettled] = useState(value);
  useEffect(() => {
    const wait = setTimeout(() => setSettled(value), 160);
    return () => clearTimeout(wait);
  }, [value]);
  return settled;
}

const typesFor = (words: string) => (words.length < 2 ? [] : assetTypes.filter(({ name }) => ` ${name.toLowerCase().replace("-", " ")}`.includes(` ${words.toLowerCase().replace("-", " ")}`)).slice(0, 2));

/** What a search field in the menu needs: the text, the answers, and the keys to walk through them. `on`: the answers are being looked at. */
export function useSearchBox({ on, onLeave, onType }: { on: boolean; onLeave: () => void; onType?: (typed: boolean) => void }) {
  const router = useRouter();
  const id = useId();
  const [text, setText] = useState("");
  const [picked, setPicked] = useState(-1);
  const words = useSettled(text.trim());
  const { data, isError, isPlaceholderData: old } = useQuery({
    queryKey: ["quick-search", words],
    enabled: on,
    staleTime: 5 * 60_000,
    // Between two words the last answers stay, pale, until the new ones are here. The popular products are no answer to a word.
    placeholderData: (last: Page<Product> | undefined, query) => (words && query?.queryKey[1] ? last : undefined),
    queryFn: ({ signal }) => api<Page<Product>>(`/products?limit=${SHOWN}&${words ? `q=${encodeURIComponent(words)}` : "sort=popular"}`, { signal, guest: true }),
  });

  const types = typesFor(words);
  const products = data?.data ?? [];
  const all = words && !old && (data?.meta.total ?? 0) > products.length ? `/explore?q=${encodeURIComponent(words)}` : undefined;
  const hrefs = [...types.map(({ slug }) => `/explore?category=${slug}`), ...(old ? [] : products.map(({ slug }) => `/products/${slug}`)), ...(all ? [all] : [])];
  const at = picked < hrefs.length ? picked : -1;

  const write = (next: string) => {
    setText(next);
    onType?.(next.trim() !== "");
  };
  const leave = () => {
    write("");
    setPicked(-1);
    onLeave();
  };
  const go = (href?: string) => {
    const typed = text.trim();
    router.push(href ?? (typed ? `/explore?q=${encodeURIComponent(typed)}` : "/explore"));
    leave();
  };

  return {
    text,
    list: { id, at, words, types, products, all, total: data?.meta.total ?? 0, old, waiting: (!data && !isError) || (old && !products.length), failed: isError && !data, onPoint: setPicked, onPick: leave },
    field: {
      name: "q",
      type: "search",
      value: text,
      maxLength: 80,
      autoComplete: "off",
      role: "combobox",
      "aria-label": "Search by product, software or anything",
      "aria-autocomplete": "list" as const,
      "aria-expanded": on,
      "aria-controls": id,
      "aria-activedescendant": on && at >= 0 ? `${id}-${at}` : undefined,
      onChange: (event: { target: { value: string } }) => {
        write(event.target.value);
        setPicked(-1);
      },
      onKeyDown: (event: KeyboardEvent) => {
        const step = { ArrowDown: 1, ArrowUp: -1 }[event.key];
        if (!step || !on || !hrefs.length) return;
        event.preventDefault();
        // One place more than there are rows: there nothing is chosen, and Enter searches for the text.
        setPicked(((at + 1 + step + hrefs.length + 1) % (hrefs.length + 1)) - 1);
      },
    },
    /** The Enter key: to the chosen row, or to everything that fits the text. */
    submit: (event: FormEvent) => {
      event.preventDefault();
      go(on && at >= 0 ? hrefs[at] : undefined);
    },
    /** To everything that fits the text, also while a row is chosen. */
    showAll: () => go(),
  };
}

interface SearchListProps {
  id: string;
  /** The row the keys or the pointer are on. */
  at: number;
  words: string;
  types: AssetType[];
  products: Product[];
  all?: string;
  total: number;
  /** The products still belong to the words before. */
  old: boolean;
  waiting: boolean;
  failed: boolean;
  onPoint: (row: number) => void;
  onPick: () => void;
}

const Heading = ({ children }: { children: string }) => <p className="px-2.5 pt-1.5 pb-1 text-sm font-semibold text-dim">{children}</p>;

/** The answers under a search field. */
export function SearchList({ id, at, words, types, products, all, total, old, waiting, failed, onPoint, onPick }: SearchListProps) {
  const row = (index: number) => ({
    id: `${id}-${index}`,
    role: "option",
    "aria-selected": at === index,
    tabIndex: -1,
    onPointerMove: () => at !== index && onPoint(index),
    onClick: onPick,
    className:
      "group/row flex min-h-12 items-center gap-3 rounded-[0.8rem] border-[2.5px] border-transparent px-2 py-1.25 font-medium outline-none transition-opacity aria-selected:border-outline aria-selected:bg-[#ffc85c] data-old:opacity-45",
  });
  const picture = "aspect-[4/3] w-15 shrink-0 rounded-[0.5rem] border-[2.5px] border-outline";
  return (
    <>
      <div id={id} role="listbox" aria-label={words ? "Found" : "Popular right now"} onPointerLeave={() => onPoint(-1)}>
        {!words && products.length > 0 && <Heading>Popular right now</Heading>}
        {types.map(({ slug, name, hue, object }, i) => (
          <Link key={slug} href={`/explore?category=${slug}`} {...row(i)} style={huedStyle(hue)}>
            <span className={cn(picture, "grid place-items-center bg-[oklch(0.9_0.07_var(--h))]")}>
              <ProductArt kind={object} className="h-9 w-auto" />
            </span>
            <span className="min-w-0 flex-1 truncate">All {/^(UI|E-)/.test(name) ? name : name.toLowerCase()}</span>
            <ArrowRight className="mr-1.5 size-4.5 shrink-0" aria-hidden />
          </Link>
        ))}
        {products.map(({ id: key, slug, name, hue, thumbnail, seller, price }, i) => (
          <Link key={key} href={`/products/${slug}`} {...row(types.length + i)} data-old={old || undefined} style={huedStyle(hue)}>
            <Image src={thumbnail} alt="" width={120} height={90} className={cn(picture, "bg-[oklch(0.8_0.1_var(--h))] object-cover")} />
            <span className="grid min-w-0 flex-1 leading-tight">
              <span className="line-clamp-2">{name}</span>
              <span className="truncate text-sm font-normal text-dim group-aria-selected/row:text-char/80">by {seller.name}</span>
            </span>
            <Price price={price} className="shrink-0 [&_s]:hidden" />
          </Link>
        ))}
        {all && (
          <Link href={all} {...row(types.length + products.length)}>
            <span className="min-w-0 flex-1 truncate pl-1.5 font-semibold">
              See all {total} results for “{words}”
            </span>
            <ArrowRight className="mr-1.5 size-4.5 shrink-0" aria-hidden />
          </Link>
        )}
      </div>
      <div role="status">
        {waiting && (
          <div className="grid gap-2 p-2">
            <span className="sr-only">Looking for products</span>
            {[0, 1, 2].map((i) => (
              <Skeleton key={i} className="h-11 rounded-[0.8rem]" />
            ))}
          </div>
        )}
        {failed && <p className="p-3 text-dim">Suggestions don’t load right now. Press Enter to search anyway.</p>}
        {!waiting && !failed && words && !products.length && (
          <div className="px-3 pt-3 pb-4 text-center">
            <p className="font-bold">Nothing found for “{words}”</p>
            <p className="mt-1 text-dim">
              Try another word, or{" "}
              <Link href="/finder" onClick={onPick} className="font-semibold text-ink brush">
                let the product finder help
              </Link>
              .
            </p>
          </div>
        )}
      </div>
    </>
  );
}
