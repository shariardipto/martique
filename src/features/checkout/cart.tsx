"use client";

import { useQuery } from "@tanstack/react-query";
import { Download, Heart, Plus, RefreshCw, ShoppingBag, Wallet } from "lucide-react";
import Link from "next/link";
import { useLayoutEffect, useRef, type ReactNode } from "react";
import { BeltEnd, EmptyTrolley } from "@/components/art/checkout";
import { FoldSearching } from "@/components/art/people";
import { CounterBack, Promises, type Promised } from "@/components/shared/counter-back";
import { formatMoney } from "@/components/shared/price";
import { container } from "@/components/shared/section";
import { TillFrame } from "@/components/shared/till-frame";
import { Button } from "@/components/ui/button";
import { ProductGrid } from "@/features/products/product-card";
import { useShop } from "@/features/products/use-shop";
import { api } from "@/lib/api";
import { messageOf } from "@/lib/forms";
import type { Page, Product } from "@/lib/types";
import { cn } from "@/lib/utils";
import { BRAND_HUE, PageHue } from "@/theme/hue";
import { BareCounter, counted } from "./bare-counter";
import { Belt, CartBox } from "./cart-box";
import { Steps } from "./steps";
import { Amount, Receipt, useQuote } from "./summary";
import { TillColumn } from "./till-column";
import { TotalBar } from "./total-bar";
import { useCart } from "./use-cart";

/** Places on the belts: two next to each other, or one where the till leaves less room. */
const places = "grid gap-y-6 sm:gap-y-8 md:grid-cols-2 md:gap-x-6 lg:grid-cols-1 xl:grid-cols-2";
const rollOn = "h-full motion-safe:animate-[ride-on_950ms_cubic-bezier(0.25,0.7,0.3,1)_backwards]";

function Place({ index, children, className }: { index: number; children?: ReactNode; className?: string }) {
  return (
    <li className={cn("relative pb-[34px] sm:pb-[55px]", className)}>
      {/* From the window's edge to the end of the row. The first box of a row draws it, and where a row has two boxes the second does not. */}
      <Belt className={cn("bg-[position:right_-28px_top] max-lg:-right-[100vw] sm:bg-[position:right_-44px_top] lg:right-3 xl:right-[calc(-100%-0.75rem)]", index % 2 === 1 && "md:hidden lg:block xl:hidden")}>
        <BeltEnd className="absolute top-0 left-full hidden h-[66px] w-9 lg:block" />
      </Belt>
      {children}
    </li>
  );
}

/** When a row of belts comes or goes, the counter below it slides to its new place instead of jumping. */
function useSmoothRows(count = 0) {
  const list = useRef<HTMLUListElement>(null);
  const last = useRef({ count: 0, height: 0, width: 0 });
  useLayoutEffect(() => {
    if (!list.current) return;
    const before = last.current;
    const now = { count, height: list.current.offsetHeight, width: list.current.offsetWidth };
    last.current = now;
    if (!before.count || !count || before.width !== now.width || before.height === now.height || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const margin = parseFloat(getComputedStyle(list.current).marginBottom);
    list.current.animate([{ marginBottom: `${margin + before.height - now.height}px` }, { marginBottom: `${margin}px` }], { duration: 550, easing: "cubic-bezier(0.3, 0.9, 0.4, 1)" });
  }, [count]);
  return list;
}

function Popular() {
  const { cart, owned } = useShop();
  const popular = useQuery({
    queryKey: ["products", "popular"],
    queryFn: () => api<Page<Product>>("/products?sort=popular&limit=12", { guest: true }).then(({ data }) => data),
  });
  const products = popular.data?.filter(({ id }) => !cart.includes(id) && !owned.includes(id)).slice(0, 4);
  if (!products?.length) return null;
  return (
    <Below title="What others are buying">
      <ProductGrid products={products} belts dense className="lg:[&>li:nth-child(4)]:hidden" />
    </Below>
  );
}

const Below = ({ title, children }: { title: string; children: ReactNode }) => (
  <section className="relative overflow-x-clip pt-12 lg:pt-16">
    <div className={container}>
      <h2 className="mb-9 text-3xl leading-[1.1] font-extrabold sm:text-[2.6rem]">{title}</h2>
      {children}
    </div>
  </section>
);

const promises: Promised = [
  [Download, "Instant download"],
  [Wallet, "Pay once"],
  [RefreshCw, "Free updates"],
];

export function Cart() {
  const { cart, wishlist, remove, keepForLater, putInCart } = useCart();
  const { owned } = useShop();
  const products = cart.data;
  const quote = useQuote({ enabled: Boolean(products?.length) });
  const saved = wishlist.data?.filter(({ id }) => !owned.includes(id) && !products?.some((one) => one.id === id)).slice(0, 6);
  const count = products?.length ?? 0;
  const list = useSmoothRows(count);
  const total = quote.data && formatMoney(quote.data.total, quote.data.currency);

  const later = saved && saved.length > 0 && (
    <Below title="Saved for later">
      <ul className="grid gap-x-7 gap-y-6 sm:gap-y-9 md:grid-cols-2 xl:grid-cols-3">
        {saved.map((product, index) => (
          <li key={index} className="relative pb-[42px] sm:pb-[66px]">
            <Belt className={cn("-right-[300vw] bg-[position:left_0_top]", index % 2 === 1 && "md:hidden", index % 3 ? "xl:hidden" : "xl:block")} />
            <CartBox key={product.id} product={product} from="wishlist" action={{ words: "Move to cart", Icon: ShoppingBag, run: () => putInCart(product) }} onRemove={() => remove(product, "wishlist")} />
          </li>
        ))}
      </ul>
    </Below>
  );

  if (cart.isError && !products) {
    return (
      <BareCounter title="Your cart didn't load" text={messageOf(cart.error)} art={<FoldSearching />}>
        <Button size="lg" onClick={() => cart.refetch()}>
          Try again
        </Button>
      </BareCounter>
    );
  }
  if (products && !products.length) {
    return (
      <>
        <BareCounter title="Your cart is empty" text="Products you add will wait for you here, on every device you log in on." art={<EmptyTrolley />}>
          <Button asChild size="lg">
            <Link href="/explore">Explore products</Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/finder">Ask the assistant</Link>
          </Button>
        </BareCounter>
        {later || <Popular />}
        <div className="h-16" />
      </>
    );
  }
  return (
    <>
      <PageHue hue={products?.[0]?.hue ?? BRAND_HUE} />
      <section className="relative overflow-x-clip">
        <div className={cn(container, "relative grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,1fr)_24.5rem] lg:grid-rows-[auto_1fr] lg:gap-x-10 xl:grid-cols-[minmax(0,1fr)_28rem]")}>
          <CounterBack wood="h-10 lg:h-18" />

          <div className="night relative col-start-1 row-start-1 pt-5 pb-9 sm:pb-12">
            <Steps at="Cart" />
            <h1 tabIndex={-1} className="mt-6 text-[clamp(2.7rem,4.7vw,4.4rem)] leading-[0.98] outline-none sm:mt-8">
              Your cart
            </h1>
            {products && (
              <p className="mt-3 text-lg font-medium">
                {counted(products.length)} on the belt.{" "}
                <Link href="/explore" className="font-semibold underline underline-offset-4">
                  Keep shopping
                </Link>
              </p>
            )}
          </div>

          <ul ref={list} aria-busy={!products} className={cn(places, "relative col-start-1 row-start-2 -mb-1.5 self-end sm:-mb-2.5")}>
            {products?.map((product, index) => (
              // The place stays, and the boxes move on to the next one.
              <Place key={index} index={index}>
                <div className={rollOn} style={{ animationDelay: `${(index % 2 ? 0 : 110) + Math.min(index >> 1, 3) * 90}ms` }}>
                  <CartBox key={product.id} product={product} eager={index < 4} from="cart" action={{ words: "Save for later", Icon: Heart, run: () => keepForLater(product) }} onRemove={() => remove(product, "cart")} />
                </div>
              </Place>
            ))}
            {!products &&
              [0, 1].map((index) => (
                <Place key={index} index={index}>
                  <div className="mx-3 h-44 animate-pulse rounded-t-2xl bg-cream/12" />
                </Place>
              ))}
            {products && products.length % 2 === 1 && (
              <Place index={1} className="hidden md:block lg:hidden xl:block">
                <Link href="/explore" className="night absolute inset-x-4 top-0 bottom-[55px] grid place-content-center justify-items-center gap-2 rounded-t-[1.3rem] border-[3px] border-b-0 border-dashed border-cream/35 font-semibold transition-colors hover:border-cream/80 hover:bg-cream/8">
                  <Plus aria-hidden className="size-8" />
                  Room for one more
                </Link>
              </Place>
            )}
          </ul>

          <TillColumn rides={count > 4 ? "always" : count > 2 && "narrow"} className="max-lg:col-start-1 max-lg:row-start-5 lg:col-start-2">
            <TillFrame
              print={quote.data ? `${quote.data.subtotal}-${quote.data.total}` : "none"}
              receipt={<Receipt quote={quote.data} error={quote.error} list />}
              display={<Amount total={total} busy={quote.isFetching} />}
            >
              <Button asChild size="lg" className="h-14 w-full text-lg" data-buy>
                <Link href="/checkout">Go to checkout</Link>
              </Button>
              <p className="mt-3.5 text-center text-[0.95rem]">Have a coupon? It goes in at the next step.</p>
            </TillFrame>
          </TillColumn>
          <Promises list={promises} className="max-lg:col-start-1 max-lg:row-start-6 lg:col-start-2" />
        </div>
      </section>
      {later}
      <div className="h-14" />
      <TotalBar total={total} note={products ? counted(products.length) : ""}>
        <Button asChild>
          <Link href="/checkout">Go to checkout</Link>
        </Button>
      </TotalBar>
    </>
  );
}
