"use client";

import { useQuery } from "@tanstack/react-query";
import Image from "next/image";
import Link from "next/link";
import { useSyncExternalStore } from "react";
import { SideStars, Stars } from "@/components/art/scenery";
import { Price } from "@/components/shared/price";
import { SearchForm } from "@/components/shared/search-form";
import { container } from "@/components/shared/section";
import { Button } from "@/components/ui/button";
import { api } from "@/lib/api";
import type { Page, Product } from "@/lib/types";
import { cn } from "@/lib/utils";
import { DarkRoom } from "./dark-room";

interface Words {
  title: string;
  text: string;
  key: { href: string; label: string };
}

export type Kind = "page" | "product" | "shop";

const words: Record<Kind, Words> = {
  page: {
    title: "We can't find this page",
    text: "The link may be old, or there is a typing mistake in the address. Search for what you need instead.",
    key: { href: "/", label: "Go home" },
  },
  product: {
    title: "We can't find this product",
    text: "It may have been taken off sale, or the link isn't complete. If you bought it, your file is still in your downloads.",
    key: { href: "/dashboard/buyer/downloads", label: "Your downloads" },
  },
  shop: {
    title: "We can't find this shop",
    text: "The seller may have closed it, or the link isn't complete.",
    key: { href: "/", label: "Go home" },
  },
};

/** Words that are in many addresses and say nothing about what somebody looked for. */
const filler = new Set("page pages such the and for not found with from this that index html htm php aspx product products seller sellers shop shops store explore item items new all test wp admin login".split(" "));

/** The address as words: /products/harbor-studo becomes "harbor studo". Numbers and very short words say nothing. */
function readable(path: string) {
  let last = path.split("/").filter(Boolean).at(-1) ?? "";
  try {
    last = decodeURIComponent(last);
  } catch {
    // An address with a broken % sign is read as it is.
  }
  return last
    .split(/[^\p{L}\p{N}]+/u)
    .filter((word) => word.length > 2 && !/^\d+$/.test(word) && !filler.has(word.toLowerCase()))
    .slice(0, 6);
}

const find = (query: string, signal: AbortSignal) => api<Page<Product>>(`/products?limit=3&${query}`, { signal, guest: true }).then(({ data }) => data);

/** Products that share words with the address: first all words, then the longest ones. When nothing fits, what sells best. */
async function guess(parts: string[], signal: AbortSignal) {
  const tries = [...new Set([parts.join(" "), ...[...parts].sort((a, b) => b.length - a.length).slice(0, 2)])].filter(Boolean);
  // All at once, so nobody waits for one answer after the other.
  const [popular, ...found] = await Promise.all([find("sort=popular", signal), ...tries.map((text) => find(`q=${encodeURIComponent(text)}`, signal))]);
  const close = found.find((products) => products.length);
  return close ? { title: "Did you mean one of these?", products: close } : { title: "Popular in the shop", products: popular! };
}

const never = () => () => {};

/** For every address that leads nowhere: what happened, a search, and products that may be the right ones. */
export default function Missing({ kind }: { kind: Kind }) {
  // The same file is made once for all wrong addresses, so the address is only known in the browser.
  const path = useSyncExternalStore(never, () => location.pathname, () => "");
  const { title, text, key } = words[kind];
  const { data, isPending } = useQuery({ queryKey: ["missing", path], enabled: Boolean(path), queryFn: ({ signal }) => guess(readable(path), signal), retry: false });

  return (
    <section className="night relative overflow-hidden bg-stage pb-14 sm:pb-20">
      <Stars clear className="hidden sm:block" />
      <SideStars />
      <div className={cn(container, "relative")}>
        <DarkRoom className="-mt-px max-sm:-mr-5 sm:mx-auto sm:max-w-[44rem]" />
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="mt-7 text-[clamp(2.3rem,6vw,4rem)] leading-[1] text-balance">{title}</h1>
          <p className="mx-auto mt-3.5 max-w-lg text-lg text-balance">{text}</p>
          <SearchForm className="mx-auto mt-6 max-w-xl text-left text-ink" />
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <Button asChild variant="outline">
              <Link href={key.href}>{key.label}</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/explore">All products</Link>
            </Button>
          </div>
        </div>
        {/* The place is kept, so nothing jumps when the products are there. */}
        <div className="mx-auto mt-12 min-h-82 max-w-5xl sm:mt-14 sm:min-h-34">
          {data && data.products.length > 0 && (
            <div className="motion-safe:animate-[at-last_300ms]">
              <h2 className="text-center font-sans text-xl font-bold tracking-normal">{data.title}</h2>
              <ul className="mt-4 grid gap-3 sm:grid-cols-3 sm:gap-4">
                {data.products.map((product) => (
                  <li key={product.id} className="day">
                    <Link href={`/products/${product.slug}`} className="group flex h-full items-center gap-3.5 rounded-[1.1rem] border-[3px] border-outline bg-[#fffaf0] p-2 pr-4 text-ink transition-colors hover:bg-[#ffefc4] sm:max-lg:flex-col sm:max-lg:items-stretch sm:max-lg:p-2.5">
                      <span className="relative aspect-[4/3] w-24 shrink-0 overflow-hidden rounded-[0.7rem] border-[2.5px] border-outline bg-soft sm:max-lg:w-full">
                        <Image src={product.thumbnail} alt="" fill sizes="(min-width: 1024px) 96px, (min-width: 640px) 30vw, 96px" className="object-cover transition-transform duration-300 group-hover:scale-106" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="line-clamp-2 leading-tight font-bold">{product.name}</span>
                        <Price price={product.price} className="mt-1" />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {isPending && (
            <div role="status" className="motion-safe:animate-pulse">
              <span className="sr-only">Looking for products that fit</span>
              <div className="mx-auto h-7 w-56 rounded-full bg-[#fffaf0]/8" />
              <div className="mt-4 grid gap-3 sm:grid-cols-3 sm:gap-4">
                {[0, 1, 2].map((i) => (
                  <div key={i} className="h-23.5 rounded-[1.1rem] bg-[#fffaf0]/8" />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
