import type { Metadata } from "next";
import { Earnings } from "@/features/dashboard/seller/sales";

export const metadata: Metadata = { title: "Earnings" };

export default function Page() {
  return <Earnings />;
}
