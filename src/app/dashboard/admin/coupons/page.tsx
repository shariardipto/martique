import type { Metadata } from "next";
import { Coupons } from "@/features/dashboard/admin/categories";

export const metadata: Metadata = { title: "Coupons" };

export default function Page() {
  return <Coupons />;
}
