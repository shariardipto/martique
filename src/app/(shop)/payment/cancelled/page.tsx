import type { Metadata } from "next";
import { PaymentResult } from "@/features/checkout/payment-result";
import { requireShopper } from "@/lib/auth/guards";

export const metadata: Metadata = { title: "Payment cancelled" };

export default async function PaymentCancelledPage({ searchParams }: PageProps<"/payment/cancelled">) {
  const { tran } = await searchParams;
  const transactionId = typeof tran === "string" ? tran : undefined;
  await requireShopper(`/payment/cancelled${transactionId ? `?tran=${encodeURIComponent(transactionId)}` : ""}`);
  return <PaymentResult transactionId={transactionId} expected="cancelled" />;
}
