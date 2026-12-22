import type { Metadata } from "next";
import { AdminPayments } from "@/features/dashboard/admin/orders";

export const metadata: Metadata = { title: "Payments" };

export default function Page() {
  return <AdminPayments />;
}
