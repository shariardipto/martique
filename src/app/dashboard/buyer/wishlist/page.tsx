import type { Metadata } from "next";
import { Wishlist } from "@/features/dashboard/buyer/wishlist";

export const metadata: Metadata = { title: "Wishlist" };

export default function Page() {
  return <Wishlist />;
}
