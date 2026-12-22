import type { Metadata } from "next";
import { SellerOverview } from "@/features/dashboard/seller/overview";

export const metadata: Metadata = { title: "Store overview" };

export default function Page() {
  return <SellerOverview />;
}
