import type { Metadata } from "next";
import { OrderDetails } from "@/features/dashboard/order-details";

export const metadata: Metadata = { title: "Order details" };

export default async function Page({ params }: PageProps<"/dashboard/admin/orders/[id]">) {
  return <OrderDetails id={(await params).id} view="admin" />;
}
