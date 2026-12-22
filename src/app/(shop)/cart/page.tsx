import type { Metadata } from "next";
import { container } from "@/components/shared/section";
import { Cart } from "@/features/checkout/cart";
import { requireShopper } from "@/lib/auth/guards";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { title: "Cart" };

export default async function CartPage() {
  await requireShopper("/cart");
  return (
    <section className={cn(container, "py-12 sm:py-16")}>
      <h1 className="mb-10 text-4xl leading-[1.05] font-extrabold sm:text-6xl">Your cart</h1>
      <Cart />
    </section>
  );
}
