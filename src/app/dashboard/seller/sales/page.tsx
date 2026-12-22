import type { Metadata } from "next";
import { Sales } from "@/features/dashboard/seller/sales";

export const metadata: Metadata = { title: "Sales" };

export default function Page() {
  return <Sales />;
}
