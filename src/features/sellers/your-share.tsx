"use client";

import { useId, useState, type CSSProperties, type ReactNode } from "react";
import { formatMoney } from "@/components/shared/price";

type Currency = "BDT" | "USD";

/** Prices people really ask, from small to big. Both lists have the same length, so one slider moves both. */
const prices: Record<Currency, number[]> = {
  BDT: [200, 300, 500, 800, 1000, 1500, 2000, 2500, 3000, 4000, 5000, 7500, 10000],
  USD: [2, 3, 5, 8, 10, 15, 19, 25, 29, 39, 49, 79, 99],
};
const currencies = [
  ["BDT", "in-bdt"],
  ["USD", "in-usd"],
] as const;

const Slide = ({ label, value, shown, min, max, onChange }: { label: string; value: number; shown: ReactNode; min: number; max: number; onChange: (value: number) => void }) => {
  const id = useId();
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="font-semibold sm:text-lg">
          {label}
        </label>
        <output htmlFor={id} className="font-groovy text-2xl tabular-nums sm:text-3xl">
          {shown}
        </output>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        style={{ "--at": (value - min) / (max - min) } as CSSProperties}
        className="coin-slide mt-2 block w-full"
      />
    </div>
  );
};

/** What a month could bring in. The same 10% as in the API (lib/money.ts). */
export function YourShare() {
  const [step, setStep] = useState(7);
  const [sales, setSales] = useState(20);
  /** An amount in the visitor's own money. */
  const money = (part: number) =>
    currencies.map(([currency, only]) => (
      <span key={currency} className={only}>
        {formatMoney(Math.round(prices[currency][step]! * 100 * part), currency).replace(/\.00$/, "")}
      </span>
    ));
  return (
    <div className="sticker rounded-[1.7rem] bg-[#fffdf6] px-5 py-6 sm:px-9 sm:py-8">
      <div className="grid gap-6 sm:gap-7">
        <Slide label="Price of one product" value={step} min={0} max={prices.BDT.length - 1} shown={money(1)} onChange={setStep} />
        <Slide label="Sales in a month" value={sales} min={1} max={100} shown={sales} onChange={setSales} />
      </div>
      <dl className="mt-6 grid gap-2 border-t-[3px] border-dotted border-char/35 pt-5 sm:mt-7 sm:text-lg" aria-live="polite">
        <div className="flex justify-between gap-4">
          <dt>Buyers pay</dt>
          <dd className="font-semibold tabular-nums">{money(sales)}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt>Our 10%</dt>
          <dd className="font-semibold tabular-nums">−{money(sales * 0.1)}</dd>
        </div>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-x-4 rounded-2xl border-[2.5px] border-outline bg-linear-to-br from-[#ffe1a3] to-[#ffb640] px-4.5 py-3">
          <dt className="text-lg font-bold sm:text-xl">You keep</dt>
          <dd className="font-groovy text-[clamp(1.8rem,9vw,2.6rem)] leading-tight tabular-nums">{money(sales * 0.9)}</dd>
        </div>
      </dl>
      <p className="mt-4 text-sm text-dim">Only an example, not a promise. Our part pays for hosting, payments and the people who answer your emails.</p>
    </div>
  );
}
