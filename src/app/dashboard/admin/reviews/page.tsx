import type { Metadata } from "next";
import { AdminReviews } from "@/features/dashboard/admin/orders";

export const metadata: Metadata = { title: "Reviews" };

export default function Page() {
  return <AdminReviews />;
}
