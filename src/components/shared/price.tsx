import { cn } from "@/lib/utils";

export interface Money {
  list: number;
  final: number;
}
export interface PriceView {
  USD: Money;
  BDT: Money;
}

/** Smallest unit to text: 1999 -> $19.99, 243900 -> ৳2,439. */
export function formatMoney(amount: number, currency: "USD" | "BDT"): string {
  return currency === "USD"
    ? `$${(amount / 100).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
    : `৳${Math.round(amount / 100).toLocaleString("en-IN")}`;
}

function One({ money, currency, className }: { money: Money; currency: "USD" | "BDT"; className: string }) {
  const reduced = money.final < money.list;
  return (
    <span className={cn("inline-flex items-baseline gap-2", className)}>
      <span className="font-display font-extrabold tabular-nums">{formatMoney(money.final, currency)}</span>
      {reduced && (
        <s className="text-[0.75em] text-dim tabular-nums">
          <span className="sr-only">Was </span>
          {formatMoney(money.list, currency)}
        </s>
      )}
    </span>
  );
}

/** Holds both prices. The visitor's region decides which one is shown. */
export function Price({ price, className }: { price: PriceView; className?: string }) {
  return (
    <span className={className}>
      <One money={price.BDT} currency="BDT" className="in-bdt" />
      <One money={price.USD} currency="USD" className="in-usd" />
    </span>
  );
}
