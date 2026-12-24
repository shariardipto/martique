import type { Metadata } from "next";
import { MissingPage } from "@/features/notices/missing-page";

export const metadata: Metadata = { title: "Product not found" };

export default function ProductNotFound() {
  return <MissingPage kind="product" />;
}
