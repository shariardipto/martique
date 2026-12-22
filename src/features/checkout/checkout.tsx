"use client";

import { Loader2, LockKeyhole, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { toast } from "sonner";
import { EmptyState } from "@/components/shared/empty-state";
import { formatMoney } from "@/components/shared/price";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { api, ApiError } from "@/lib/api";
import { messageOf } from "@/lib/forms";
import { Totals, useQuote } from "./summary";


const methods = {
  sslcommerz: { name: "SSLCommerz", text: "bKash, Nagad, Rocket, cards and internet banking, in taka." },
  stripe: { name: "Stripe", text: "Cards and the wallets Stripe supports in your country, in US dollars." },
};

export function Checkout({ productId }: { productId?: string }) {
  const [code, setCode] = useState("");
  const [coupon, setCoupon] = useState<string>();
  const [paying, setPaying] = useState(false);
  const plain = useQuote({ productId });
  const reduced = useQuote({ productId, coupon, enabled: Boolean(coupon) });
  const quote = coupon && reduced.data ? reduced.data : plain.data;

  if (plain.isError) {
    const owned = plain.error instanceof ApiError && plain.error.code === "ALREADY_OWNED";
    return (
      <EmptyState title={owned ? "You already own this" : "There's nothing to pay for"} text={messageOf(plain.error)}>
        <Button asChild>
          <Link href={owned ? "/dashboard/buyer/downloads" : "/explore"}>{owned ? "Go to your downloads" : "Explore products"}</Link>
        </Button>
        {!owned && (
          <Button variant="outline" onClick={() => plain.refetch()}>
            Try again
          </Button>
        )}
      </EmptyState>
    );
  }
  if (!quote) {
    return (
      <div className="grid gap-10 lg:grid-cols-[1.7fr_1fr]">
        <Skeleton className="h-64" />
        <Skeleton className="h-64" />
      </div>
    );
  }

  const method = methods[quote.gateway];
  const pay = async () => {
    setPaying(true);
    try {
      const { data } = await api<{ data: { url: string } }>("/checkout", {
        method: "POST",
        body: { ...(productId && { productId }), ...(quote.coupon && { coupon: quote.coupon.code }) },
      });
      window.location.assign(data.url);
    } catch (error) {
      toast.error(messageOf(error));
      setPaying(false);
    }
  };

  return (
    <div className="grid items-start gap-10 lg:grid-cols-[1.7fr_1fr]">
      <div className="grid gap-10">
        <section>
          <h2 className="mb-4 text-2xl font-extrabold">Your order</h2>
          <ul>
            {quote.items.map((item) => (
              <li key={item.id} className="flex items-center gap-4 border-t border-line py-4">
                <Image src={item.thumbnail} alt="" width={160} height={120} className="aspect-[4/3] w-24 rounded-md object-cover" />
                <div className="min-w-0 flex-1">
                  <h3 className="truncate text-lg font-bold">{item.name}</h3>
                  <p className="text-dim">by {item.sellerName}</p>
                </div>
                <p className="text-right tabular-nums">
                  <span className="block font-semibold">{formatMoney(item.final, quote.currency)}</span>
                  {item.final < item.list && <s className="text-sm text-dim">{formatMoney(item.list, quote.currency)}</s>}
                </p>
              </li>
            ))}
          </ul>
        </section>
        <section>
          <h2 className="mb-4 text-2xl font-extrabold">Payment</h2>
          <div className="flex items-start gap-4 rounded-lg border-2 border-ink p-5">
            <LockKeyhole className="mt-0.5 size-6 shrink-0" aria-hidden />
            <div>
              <p className="text-lg font-semibold">{method.name}</p>
              <p className="text-dim">{method.text}</p>
              <p className="mt-2 text-sm text-dim">
                You&apos;ll pay on {method.name}&apos;s own page and come straight back. To pay the other way, change the currency at the top.
              </p>
            </div>
          </div>
        </section>
      </div>

      <aside className="rounded-xl bg-soft p-6 lg:sticky lg:top-24">
        <h2 className="mb-5 text-2xl font-extrabold">Summary</h2>
        <Totals quote={quote} />
        <form
          className="mt-6"
          onSubmit={(event) => {
            event.preventDefault();
            const next = code.trim().toUpperCase();
            if (next && next === coupon) reduced.refetch();
            else if (next) setCoupon(next);
          }}
        >
          <Label htmlFor="coupon" className="mb-2 font-semibold">
            Coupon
          </Label>
          {quote.coupon ? (
            <p className="flex items-center justify-between rounded-md bg-success-soft py-1 pr-1 pl-3.5 text-success">
              <span>
                <strong>{quote.coupon.code}</strong> takes {quote.coupon.percent}% off
              </span>
              <Button type="button" variant="ghost" size="icon-sm" aria-label="Remove coupon" onClick={() => (setCoupon(undefined), setCode(""))}>
                <X />
              </Button>
            </p>
          ) : (
            <div className="flex gap-2">
              <Input
                id="coupon"
                value={code}
                onChange={(event) => setCode(event.target.value)}
                autoComplete="off"
                maxLength={24}
                className="uppercase"
                aria-invalid={reduced.isError}
                aria-describedby="coupon-note"
              />
              <Button type="submit" variant="outline" disabled={!code.trim() || reduced.isFetching}>
                {reduced.isFetching ? <Loader2 className="animate-spin" /> : "Apply"}
              </Button>
            </div>
          )}
          <p id="coupon-note" role="alert" className="mt-1.5 text-sm font-medium text-danger">
            {coupon && reduced.isError ? messageOf(reduced.error) : ""}
          </p>
        </form>
        <Button size="lg" className="mt-4 w-full" disabled={paying || reduced.isFetching} onClick={pay}>
          {paying && <Loader2 className="animate-spin" />}
          {paying ? `Opening ${method.name}` : `Pay ${formatMoney(quote.total, quote.currency)}`}
        </Button>
        <p className="mt-3 text-center text-sm text-dim">
          By paying you accept our{" "}
          <Link href="/terms" className="underline underline-offset-4">
            terms
          </Link>
          .
        </p>
      </aside>
    </div>
  );
}
