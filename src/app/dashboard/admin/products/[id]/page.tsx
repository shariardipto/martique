import type { Metadata } from "next";
import { AdminProduct } from "@/features/dashboard/admin/products";

export const metadata: Metadata = { title: "Product" };

export default async function Page({ params }: PageProps<"/dashboard/admin/products/[id]">) {
  return <AdminProduct id={(await params).id} />;
}
