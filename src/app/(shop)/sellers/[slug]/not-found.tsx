import type { Metadata } from "next";
import { MissingPage } from "@/features/notices/missing-page";

export const metadata: Metadata = { title: "Shop not found" };

export default function ShopNotFound() {
  return <MissingPage kind="shop" />;
}
