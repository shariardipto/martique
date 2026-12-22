import type { Metadata } from "next";
import { AdminOrders } from "@/features/dashboard/admin/orders";

export const metadata: Metadata = { title: "Orders" };

export default function Page() {
  return <AdminOrders />;
}
