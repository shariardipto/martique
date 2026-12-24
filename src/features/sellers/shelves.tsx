"use client";

import { ArrowDownUp } from "lucide-react";
import { useRouter } from "next/navigation";
import { useOptimistic, useTransition, type ReactNode } from "react";
import { Pick } from "@/components/shared/pick";
import type { Store } from "@/lib/types";
import { cn } from "@/lib/utils";
import { shopHref, shopSorts, type ShopView } from "./shop-url";

const key = "flex h-11 items-center gap-1.5 rounded-full border-[2.5px] border-outline bg-surface px-3.5 text-[0.95rem] font-semibold sm:gap-2 sm:px-4.5 sm:text-base transition-colors hover:bg-[#ffefc4] aria-pressed:bg-[#ffc85c]";

/** The products of a shop, and the keys that sort them. A choice shows at once, and the page stays where it is. */
export function Shelves({ store, view, children }: { store: Pick<Store, "slug" | "kinds" | "productCount">; view: ShopView; children: ReactNode }) {
  const router = useRouter();
  const [busy, start] = useTransition();
  const [now, setNow] = useOptimistic(view);
  const go = (change: Partial<ShopView>) =>
    start(() => {
      const next = { ...now, ...change };
      setNow(next);
      router.push(shopHref(store.slug, next), { scroll: false });
    });
  const kinds = store.kinds ?? [];

  return (
    <>
      {store.productCount > 3 && (
        <div className="mb-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 sm:mb-14">
          {kinds.length > 1 && (
            <div role="group" aria-label="Type of product" className="flex flex-wrap justify-center gap-1.5 sm:gap-2">
              {[{ slug: undefined, name: "Everything", count: store.productCount }, ...kinds].map(({ slug, name, count }) => (
                <button key={name} type="button" aria-pressed={now.category === slug} className={key} onClick={() => go({ category: slug })}>
                  {slug ? (
                    name
                  ) : (
                    <>
                      <span className="sm:hidden">All</span>
                      <span className="max-sm:hidden">{name}</span>
                    </>
                  )}
                  <span className="text-sm font-medium text-dim tabular-nums in-aria-pressed:text-char">{count.toLocaleString("en")}</span>
                </button>
              ))}
            </div>
          )}
          <Pick label="Sort by" value={now.sort} options={shopSorts} icon={<ArrowDownUp aria-hidden className="size-4" />} className="bg-surface data-[size=default]:h-11" onChange={(sort) => go({ sort: sort ?? "popular" })} />
        </div>
      )}
      <div aria-busy={busy} className={cn("transition-opacity", busy && "opacity-60 delay-150")}>
        {children}
      </div>
    </>
  );
}
