"use client";

import { useQuery } from "@tanstack/react-query";
import { Mail, PackagePlus, PencilLine, Share2 } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { api } from "@/lib/api";
import { useUser } from "@/lib/auth/use-user";
import { share } from "@/lib/share";
import type { Profile, Store } from "@/lib/types";
import { cn } from "@/lib/utils";

/** What the creator says about the shop. A long text shows its first lines, and the rest on a click. */
export function Story({ text, more }: { text: string; more: string | null }) {
  const box = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [long, setLong] = useState(false);
  useEffect(() => {
    const element = box.current!;
    const watch = new ResizeObserver(() => setLong((was) => (element.dataset.open ? was : element.scrollHeight > element.clientHeight + 4)));
    watch.observe(element);
    return () => watch.disconnect();
  }, []);
  return (
    <div>
      <div ref={box} data-open={open || undefined} className={cn("text-[1.05rem] leading-relaxed font-medium wrap-anywhere sm:text-lg", !open && "line-clamp-6 lg:line-clamp-7")}>
        <p>{text}</p>
        {more && <p className="mt-2.5">{more}</p>}
      </div>
      {long && (
        <button type="button" aria-expanded={open} className="mt-1 py-1 font-semibold underline underline-offset-4" onClick={() => setOpen(!open)}>
          {open ? "Read less" : "Read more"}
        </button>
      )}
    </div>
  );
}

/** Is this the shop of the person who is looking at it? */
export function useOwnShop(slug: string) {
  const { user } = useUser();
  const { data } = useQuery({
    queryKey: ["me", user?.id],
    enabled: user?.role === "seller",
    queryFn: () => api<{ data: Profile }>("/me").then(({ data }) => data),
  });
  return Boolean(user) && data?.store?.slug === slug;
}

/** Visitors can write to the creator. The creator gets the keys to the shop instead. */
export function ShopKeys({ store }: { store: Pick<Store, "name" | "slug" | "contactEmail"> }) {
  const own = useOwnShop(store.slug);
  return (
    <div className={cn("flex gap-3", own && "flex-wrap gap-2.5")}>
      {own ? (
        <>
          <Button asChild className="px-4 max-sm:flex-1">
            <Link href="/dashboard/seller/profile">
              <PencilLine /> Edit your shop
            </Link>
          </Button>
          <Button asChild variant="outline" className="px-4 max-sm:flex-1">
            <Link href="/dashboard/seller/products/add">
              <PackagePlus /> Add a product
            </Link>
          </Button>
        </>
      ) : (
        store.contactEmail && (
          <Button asChild variant="outline" className="min-w-0 shrink max-sm:flex-1">
            <a href={`mailto:${store.contactEmail}`} title={store.contactEmail}>
              <Mail />
              <span className="truncate">{store.contactEmail}</span>
            </a>
          </Button>
        )
      )}
      <Button variant="outline" size={own || store.contactEmail ? "icon" : "default"} aria-label={`Share the shop of ${store.name}`} onClick={() => share(store.name)}>
        <Share2 />
        {!own && !store.contactEmail && "Share this shop"}
      </Button>
    </div>
  );
}
