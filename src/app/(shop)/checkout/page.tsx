import type { Metadata } from "next";
import { PayMachine } from "@/components/art/scenery";
import { PageSky } from "@/components/shared/page-sky";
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
    <>
      <PageSky title="Checkout" art={<PayMachine className="mb-14 w-full" />} className="lg:min-h-64" />
      <section className={cn(container, "pt-6 pb-16")}>
        <Checkout productId={productId} />
      </section>
    </>
  );
}
