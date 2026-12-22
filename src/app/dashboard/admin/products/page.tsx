import type { Metadata } from "next";
import { AdminProducts } from "@/features/dashboard/admin/products";

export const metadata: Metadata = { title: "Products" };

export default function Page() {
  return <AdminProducts />;
}
