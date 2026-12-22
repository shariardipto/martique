import type { Metadata } from "next";
import { MyProduct } from "@/features/dashboard/seller/products";

export const metadata: Metadata = { title: "Product" };

export default async function Page({ params }: PageProps<"/dashboard/seller/products/[id]">) {
  return <MyProduct id={(await params).id} />;
}
