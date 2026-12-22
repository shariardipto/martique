import type { Metadata } from "next";
import { SellerProfile } from "@/features/dashboard/seller/store";

export const metadata: Metadata = { title: "Profile" };

export default function Page() {
  return <SellerProfile />;
}
