import type { Metadata } from "next";
import { BeforeYouOpen, NineForYou, OpeningComic } from "@/features/sellers/opening";
import { ShopBuilder } from "@/features/sellers/shop-builder";

export const metadata: Metadata = {
  title: "Become a seller",
  description: "Open a shop on Martique for your templates, kits, code, books or art. No monthly fee, and you keep 90% of every sale.",
};

const facts = [
  ["Free", "to open, with no monthly fee"],
  ["90%", "of every sale is yours"],
  ["2 days", "until you hear from us, usually"],
];

export default function BecomeSellerPage() {
  return (
    <>
      <ShopBuilder>
        <h1 className="text-[clamp(2.6rem,5.2vw,4.9rem)] leading-[0.98] text-balance">Open a shop for the things you&apos;ve made</h1>
        <p className="mx-auto mt-5 max-w-lg text-lg font-medium sm:text-xl lg:mx-0">Templates, kits, code, books or art. Fill in the plan, and watch your shop being built.</p>
        <dl className="mt-7 grid grid-cols-3 gap-3 sm:mt-9 sm:gap-6 lg:max-w-xl">
          {facts.map(([big, small]) => (
            <div key={big} className="flex flex-col">
              <dt className="order-2 mt-1 text-sm leading-snug sm:text-base sm:leading-snug">{small}</dt>
              <dd className="font-groovy text-[clamp(1.5rem,7.4vw,2.6rem)] leading-none whitespace-nowrap text-[#ffc85c]">{big}</dd>
            </div>
          ))}
        </dl>
      </ShopBuilder>
      <NineForYou />
      <OpeningComic />
      <BeforeYouOpen />
    </>
  );
}
