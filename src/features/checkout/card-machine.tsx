import { BankCard } from "@/components/art/checkout";
import { TillFace } from "@/components/art/till";
import { cn } from "@/lib/utils";
import type { Quote } from "./summary";

export const methods = {
  sslcommerz: { name: "SSLCommerz", money: "in taka", ways: ["bKash", "Nagad", "Rocket", "Cards", "Internet banking"] },
  stripe: { name: "Stripe", money: "in US dollars", ways: ["Credit cards", "Debit cards", "Wallets in your country"] },
};

/** The card machine says who takes the payment. The visitor's country decides that. The card goes in when somebody is about to pay. */
export function CardMachine({ gateway, className }: { gateway?: Quote["gateway"]; className?: string }) {
  const method = gateway && methods[gateway];
  return (
    <section aria-labelledby="payment" data-turn="" className={cn("relative pt-20", className)}>
      <BankCard className="absolute top-0 left-1/2 w-24 -translate-x-1/2 transition-transform duration-500 ease-[cubic-bezier(0.3,1.3,0.5,1)] buy:translate-y-9" />
      <div className="relative rounded-t-[1.9rem] rounded-b-xl border-[3px] border-char bg-linear-to-b from-[#bcb8e2] to-[#8a86c6] p-3 pt-2.5 text-char">
        <span aria-hidden className="mx-auto mb-2.5 block h-3 w-36 rounded-full bg-char" />
        <div className="relative overflow-hidden rounded-[1.1rem] border-[3px] border-char bg-[#dfeeb0] px-4 pt-3 pb-4 shadow-[inset_0_6px_0_rgb(46_44_47/0.12)]">
          <span aria-hidden className="absolute inset-y-0 right-[14%] w-9 -skew-x-12 bg-white/40" />
          <div className="relative flex items-center gap-x-3 gap-y-1 sm:max-xl:flex-col sm:max-xl:items-start">
            <TillFace className="h-11 w-[3.6rem] shrink-0 sm:max-xl:-ml-1" />
            <h2 id="payment" className="text-base leading-tight font-semibold tracking-normal">
              Payment
              <span className="block font-groovy text-[1.4rem] font-normal">{method?.name ?? "\u2026"}</span>
            </h2>
          </div>
          <p className="relative mt-2 min-h-[2lh] text-[0.95rem] leading-snug">{method && `You pay ${method.money} on ${method.name}'s own page and come straight back here.`}</p>
        </div>
        <ul aria-label="Ways to pay" className="mt-3 flex flex-wrap gap-1.5 pb-0.5">
          {method?.ways.map((way) => (
            <li key={way} className="rounded-md border-2 border-char bg-[#fffaf0] px-2 py-0.5 text-sm font-semibold">
              {way}
            </li>
          )) ?? <li className="h-7 w-full" />}
        </ul>
      </div>
      <div aria-hidden className="mx-2 -mt-1.5 h-4 rounded-b-xl border-[3px] border-char bg-[#5a57ab]" />
    </section>
  );
}
