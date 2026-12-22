import type { Metadata } from "next";
import { SellerReviews } from "@/features/dashboard/seller/reviews";

export const metadata: Metadata = { title: "Reviews" };

export default function Page() {
  return <SellerReviews />;
}
