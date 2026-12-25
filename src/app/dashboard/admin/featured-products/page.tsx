import type { Metadata } from "next";
import { FeaturedProducts } from "@/features/dashboard/admin/featured-products";

export const metadata: Metadata = { title: "Featured products" };

export default function Page() {
  return <FeaturedProducts />;
}
