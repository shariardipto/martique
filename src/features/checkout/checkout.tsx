"use client";

import { Download, Loader2, LockKeyhole, Wallet } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Fold, FoldSearching } from "@/components/art/people";
import { CounterBack, Promises, type Promised } from "@/components/shared/counter-back";
import { formatMoney } from "@/components/shared/price";
import { container } from "@/components/shared/section";
import { TillFrame } from "@/components/shared/till-frame";
import { Button } from "@/components/ui/button";
import { api, ApiError } from "@/lib/api";
import { messageOf } from "@/lib/forms";
import { cn } from "@/lib/utils";
import { BRAND_HUE, PageHue } from "@/theme/hue";
import { BareCounter, counted } from "./bare-counter";
import { CardMachine, methods } from "./card-machine";
import { Coupon } from "./coupon";
import { BoxWaiting, PackedBox } from "./packed-box";
import { Steps } from "./steps";
import { Amount, Receipt, useQuote } from "./summary";
import { TillColumn } from "./till-column";
import { TotalBar } from "./total-bar";

const promises: Promised = [
  [LockKeyhole, "Safe payment"],
  [Download, "Instant download"],
  [Wallet, "Pay once"],
];

export function Checkout({ productId }: { productId?: string }) {
  const [coupon, setCoupon] = useState<string>();
  const [paying, setPaying] = useState(false);
  const plain = useQuote({ productId });
  const reduced = useQuote({ productId, coupon, enabled: Boolean(coupon) });
  const quote = coupon && reduced.data ? reduced.data : plain.data;

  // Somebody who comes back from the payment page with the browser's back button finds this page as it was.
  useEffect(() => {
    const back = (event: PageTransitionEvent) => event.persisted && setPaying(false);
    window.addEventListener("pageshow", back);
    return () => window.removeEventListener("pageshow", back);
  }, []);

  const code = plain.error instanceof ApiError ? plain.error.code : undefined;
  const owned = code === "ALREADY_OWNED";
  const nothing = code === "NOTHING_TO_BUY";
  // A lost connection doesn't take away a page that is already there.
  if (plain.isError && (owned || nothing || !plain.data)) {
    return (
      <>
        <BareCounter title={owned ? "You already own this" : nothing ? "There's nothing to pay for" : "The checkout didn't load"} text={owned ? "It is in your downloads, ready whenever you need it." : messageOf(plain.error)} art={owned ? <Fold className="mx-auto w-3/4" /> : <FoldSearching />}>
          <Button asChild size="lg">
            <Link href={owned ? "/dashboard/buyer/downloads" : "/explore"}>{owned ? "Go to your downloads" : "Explore products"}</Link>
          </Button>
          {!owned && (
            <Button variant="outline" size="lg" onClick={() => plain.refetch()}>
              Try again
            </Button>
          )}
        </BareCounter>
        <div className="h-14" />
      </>
    );
  }

  const total = quote && formatMoney(quote.total, quote.currency);
  const pay = async () => {
    if (!quote) return;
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
  const waiting = !quote || paying || reduced.isFetching;

  return (
    <>
      <PageHue hue={quote?.items[0]?.hue ?? BRAND_HUE} />
      <section className="relative overflow-x-clip">
        <div
          className={cn(
            container,
            "till relative grid grid-cols-[minmax(0,1fr)] sm:grid-cols-[minmax(0,1fr)_15rem] sm:gap-x-4 lg:grid-cols-[minmax(0,1fr)_14rem_24.5rem] lg:grid-rows-[auto_1fr] xl:grid-cols-[minmax(0,1fr)_18.5rem_28rem] xl:gap-x-8",
          )}
        >
          <CounterBack wood="h-10 lg:h-18" />

          <div className="night relative col-start-1 row-start-1 pt-5 pb-10 sm:col-end-3">
            <Steps at="Payment" />
            <h1 className="mt-6 text-[clamp(2.7rem,4.7vw,4.4rem)] leading-[0.98] sm:mt-8">Checkout</h1>
          </div>

          <div className="relative col-start-1 row-start-2 -mb-2.5 self-end sm:-ml-9">{quote ? <PackedBox quote={quote} change={!productId} /> : <BoxWaiting />}</div>

          <CardMachine gateway={quote?.gateway} className="max-sm:row-start-5 max-sm:mx-auto max-sm:mt-6 max-sm:w-full max-sm:max-w-md sm:col-start-2 sm:row-start-2 sm:-mb-2.5 sm:self-end" />

          <TillColumn rides={(quote?.items.length ?? 0) > 6 && "always"} className="max-lg:col-span-full max-lg:row-start-6 lg:col-start-3">
            <TillFrame print={quote ? `${quote.subtotal}-${quote.total}` : "none"} receipt={<Receipt quote={quote} />} display={<Amount total={total} busy={reduced.isFetching} />}>
              <Coupon
                used={quote?.coupon ?? null}
                busy={reduced.isFetching}
                error={coupon && reduced.isError ? messageOf(reduced.error) : undefined}
                onApply={(code) => (code === coupon ? reduced.refetch() : setCoupon(code))}
                onRemove={() => setCoupon(undefined)}
              />
              <Button size="lg" className="mt-3.5 h-14 w-full text-lg" data-buy disabled={waiting} onClick={pay}>
                {paying && <Loader2 className="animate-spin" />}
                {paying ? `Opening ${methods[quote!.gateway].name}` : quote ? `Pay ${total}` : "Pay"}
              </Button>
              <p className="mt-3.5 text-center text-[0.95rem]">
                By paying you accept our{" "}
                <Link href="/terms" className="font-semibold underline underline-offset-4">
                  terms
                </Link>
                .
              </p>
            </TillFrame>
          </TillColumn>
          <Promises list={promises} className="max-lg:col-span-full max-lg:row-start-7 lg:col-start-3 xl:text-[0.95rem]" />
        </div>
      </section>
      <div className="h-14" />
      <TotalBar total={total} note={quote ? counted(quote.items.length) : ""}>
        <Button disabled={waiting} onClick={pay}>
          {paying && <Loader2 className="animate-spin" />}
          {paying ? "Opening" : "Pay now"}
        </Button>
      </TotalBar>
    </>
  );
}
