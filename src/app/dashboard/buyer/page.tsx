import type { Metadata } from "next";
import { BuyerOverview } from "@/features/dashboard/buyer/overview";

export const metadata: Metadata = { title: "Overview" };

export default function Page() {
  return <BuyerOverview />;
}
