import type { Metadata } from "next";
import { Purchases } from "@/features/dashboard/buyer/purchases";

export const metadata: Metadata = { title: "My purchases" };

export default function Page() {
  return <Purchases />;
}
