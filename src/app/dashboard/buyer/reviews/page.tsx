import type { Metadata } from "next";
import { MyReviews } from "@/features/dashboard/buyer/reviews";

export const metadata: Metadata = { title: "My reviews" };

export default function Page() {
  return <MyReviews />;
}
