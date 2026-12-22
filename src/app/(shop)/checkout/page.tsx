import type { Metadata } from "next";
import { container } from "@/components/shared/section";
import { Checkout } from "@/features/checkout/checkout";
import { requireShopper } from "@/lib/auth/guards";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { title: "Checkout" };

export default async function CheckoutPage({ searchParams }: PageProps<"/checkout">) {
  const { product } = await searchParams;
  const productId = typeof product === "string" && /^[a-f\d]{24}$/i.test(product) ? product : undefined;
  await requireShopper(productId ? `/checkout?product=${productId}` : "/checkout");
  return (
    <section className={cn(container, "py-12 sm:py-16")}>
      <h1 className="mb-10 text-4xl leading-[1.05] font-extrabold sm:text-6xl">Checkout</h1>
      <Checkout productId={productId} />
    </section>
  );
}
