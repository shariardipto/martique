import type { Metadata } from "next";
import { PaymentResult } from "@/features/checkout/payment-result";
import { requireShopper } from "@/lib/auth/guards";

export const metadata: Metadata = { title: "Payment failed" };

export default async function PaymentFailedPage({ searchParams }: PageProps<"/payment/failed">) {
  const { tran } = await searchParams;
  const transactionId = typeof tran === "string" ? tran : undefined;
  await requireShopper(`/payment/failed${transactionId ? `?tran=${encodeURIComponent(transactionId)}` : ""}`);
  return <PaymentResult transactionId={transactionId} expected="failed" />;
}
