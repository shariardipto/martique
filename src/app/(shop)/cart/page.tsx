import type { Metadata } from "next";
import { Cart } from "@/features/checkout/cart";
import { requireShopper } from "@/lib/auth/guards";

export const metadata: Metadata = { title: "Cart" };

export default async function CartPage() {
  await requireShopper("/cart");
  return <Cart />;
}
