import type { Metadata } from "next";
import { Applications } from "@/features/dashboard/admin/requests";

export const metadata: Metadata = { title: "Seller applications" };

export default function Page() {
  return <Applications />;
}
