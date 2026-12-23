import type { Metadata } from "next";
import { Bit } from "@/components/art/people";
import { PageSky } from "@/components/shared/page-sky";
import { container } from "@/components/shared/section";
import { Cart } from "@/features/checkout/cart";
import { requireShopper } from "@/lib/auth/guards";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { title: "Cart" };

export default async function CartPage() {
  await requireShopper("/cart");
  return (
    <>
      <PageSky title="Your cart" art={<Bit className="mx-auto w-56" />} className="lg:min-h-64" />
      <section className={cn(container, "pt-6 pb-16")}>
        <Cart />
      </section>
    </>
  );
}
