import type { Metadata } from "next";
import { formatMoney } from "@/components/shared/price";
import { container } from "@/components/shared/section";
import { SellerApplication } from "@/features/sellers/seller-application";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Become a seller",
  description: "Open a store on Martique and keep 90% of every sale.",
};

const steps = [
  { title: "Apply", text: "Tell us about your store. A person reads it, usually within two working days." },
  { title: "Upload", text: "Add your files, pictures and price. We check each product before it goes on sale." },
  { title: "Earn", text: "You get 90% of every sale. Each order shows the price, our commission and your part." },
];

export default function BecomeSellerPage() {
  return (
    <>
      <section className="bg-stage py-12 sm:py-16">
        <div className={container}>
          <h1 className="max-w-3xl text-4xl leading-[1.03] font-extrabold sm:text-6xl">Open a store for the things you&apos;ve made</h1>
          <p className="mt-5 max-w-xl text-lg">No monthly fee and no exclusivity. You set the price and we take 10% when something sells.</p>
        </div>
      </section>
      <section className={cn(container, "grid items-start gap-14 py-14 lg:grid-cols-[1fr_1.1fr]")}>
        <div>
          <div className="overflow-hidden rounded-xl font-display font-extrabold">
            <div className="flex h-28 text-3xl sm:h-32 sm:text-5xl">
              <span className="flex flex-[9] items-end bg-brand p-4 text-white">
                <span className="in-bdt">{formatMoney(270000, "BDT")}</span>
                <span className="in-usd">{formatMoney(2700, "USD")}</span>
              </span>
              <span className="flex-1 bg-stage-deep" />
            </div>
          </div>
          <p className="mt-3 text-dim">
            What you earn from one sale at <span className="in-bdt">{formatMoney(300000, "BDT")}</span>
            <span className="in-usd">{formatMoney(3000, "USD")}</span>
          </p>
          <ol className="mt-10">
            {steps.map(({ title, text }, index) => (
              <li key={title} className="flex gap-5 border-t border-line py-5">
                <span className="w-8 font-display text-3xl font-extrabold text-brand" aria-hidden>
                  {index + 1}
                </span>
                <div>
                  <h2 className="text-xl font-extrabold">{title}</h2>
                  <p className="mt-1 text-dim">{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className="rounded-xl bg-surface p-6 shadow-[0_0_0_1px_var(--line),0_8px_0_var(--stage)] sm:p-9">
          <SellerApplication />
        </div>
      </section>
    </>
  );
}
