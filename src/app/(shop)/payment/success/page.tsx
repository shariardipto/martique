import type { Metadata } from "next";
import { PaymentResult } from "@/features/checkout/payment-result";
import { requireShopper } from "@/lib/auth/guards";

export const metadata: Metadata = { title: "Payment received" };

export default async function PaymentSuccessPage({ searchParams }: PageProps<"/payment/success">) {
  const { tran } = await searchParams;
  const transactionId = typeof tran === "string" ? tran : undefined;
  await requireShopper(`/payment/success${transactionId ? `?tran=${encodeURIComponent(transactionId)}` : ""}`);
  return <PaymentResult transactionId={transactionId} expected="success" />;
}
