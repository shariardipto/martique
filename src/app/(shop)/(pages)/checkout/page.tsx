import type { Metadata } from "next";
import { Checkout } from "@/features/checkout/checkout";
import { requireShopper } from "@/lib/auth/guards";

export const metadata: Metadata = { title: "Checkout" };

export default async function CheckoutPage({ searchParams }: PageProps<"/checkout">) {
  const { product } = await searchParams;
  const productId = typeof product === "string" && /^[a-f\d]{24}$/i.test(product) ? product : undefined;
  await requireShopper(productId ? `/checkout?product=${productId}` : "/checkout");
  return <Checkout productId={productId} />;
}
